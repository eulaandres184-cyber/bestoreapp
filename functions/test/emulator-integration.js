'use strict';

const assert = require('node:assert/strict');
const { initializeApp } = require('firebase-admin/app');
const { getAuth } = require('firebase-admin/auth');
const { getFirestore } = require('firebase-admin/firestore');

async function post(url, body, token) {
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
        body: JSON.stringify(body)
    });
    const result = await response.json();
    if (!response.ok) throw new Error(`${response.status}: ${JSON.stringify(result)}`);
    return result;
}

async function uploadProductImage(projectId, uid, token) {
    const url = `http://127.0.0.1:9199/v0/b/${projectId}.firebasestorage.app/o?uploadType=media&name=${encodeURIComponent(`product-images/${uid}/test.png`)}`;
    return fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'image/png', Authorization: `Bearer ${token}` },
        body: Buffer.from('test-image')
    });
}

async function main() {
    const projectId = process.env.GCLOUD_PROJECT;
    assert.equal(projectId, 'demo-bestore');
    assert.ok(process.env.FIRESTORE_EMULATOR_HOST);
    assert.ok(process.env.FIREBASE_AUTH_EMULATOR_HOST);
    const app = initializeApp({ projectId });
    const auth = getAuth(app);
    const db = getFirestore(app);
    const authUrl = `http://${process.env.FIREBASE_AUTH_EMULATOR_HOST}/identitytoolkit.googleapis.com/v1/accounts`;
    const email = 'admin@example.test';
    const password = 'emulator-password';
    const created = await post(`${authUrl}:signUp?key=test`, { email, password, returnSecureToken: true });
    await db.doc(`users/${created.localId}`).set({ role: 'admin', active: true });
    await auth.setCustomUserClaims(created.localId, { bestoreRole: 'admin' });
    const login = await post(`${authUrl}:signInWithPassword?key=test`, { email, password, returnSecureToken: true });
    const adminImage = await uploadProductImage(projectId, created.localId, login.idToken);
    assert.equal(adminImage.status, 200, 'un administrador activo debe poder subir imágenes en su ruta');

    const callable = async (name, data) => {
        const result = await post(`http://127.0.0.1:5001/${projectId}/us-central1/${name}`, { data }, login.idToken);
        return result.result;
    };

    async function checkStockOperations() {
        await db.doc('secure_inventory/ACC-3').set({ id: 'ACC-3', name: 'Cargador', type: 'acc', active: true, stock: 3, priceCents: 10000 });
        await callable('openAllRegisters', { openingCentsByMedium: { cash: 50000, transfer: 0, card: 0 } });
        const withdrawal = { operationId: '01234567-1234-4234-8234-012345678920',
            id: 'ACC-3', quantity: 1, reason: 'defective', note: 'Falla' };
        const defective = await callable('recordStockWithdrawal', withdrawal);
        assert.equal((await callable('recordStockWithdrawal', withdrawal)).caseId, defective.caseId);
        await callable('recordStockWithdrawal', { ...withdrawal, operationId: '01234567-1234-4234-8234-012345678921',
            reason: 'gift', note: 'Sorteo' });
        await assert.rejects(callable('saveInventoryItem', {
            id: 'ACC-3', name: 'Cargador', type: 'acc', active: true, stock: 3, expectedStock: 3, priceCents: 10000
        }), /stock cambió/);
        assert.equal((await callable('listDefectiveStock', {})).length, 1);
        await callable('resolveDefectiveStock', { operationId: '01234567-1234-4234-8234-012345678922',
            caseId: defective.caseId, resolution: 'restore', note: 'Reparado' });
        assert.equal((await db.doc('secure_inventory/ACC-3').get()).data().stock, 2);
        const sale = await callable('recordSale', {
            operationId: '01234567-1234-4234-8234-012345678923', items: [{ id: 'ACC-3', quantity: 1 }],
            payment: { cashCents: 10000, transferCents: 0, cardBaseCents: 0 }
        });
        await callable('createReturnCreditWithDefectiveStock', {
            operationId: '01234567-1234-4234-8234-012345678924', ticketId: sale.ticketId,
            customerName: 'Cliente de prueba', reason: 'Falla',
            items: [{ id: 'ACC-3', quantity: 1, restock: false, defective: true }]
        });
        const [returned] = await callable('listDefectiveStock', {});
        assert.equal(returned.source, 'return');
        await callable('resolveDefectiveStock', { operationId: '01234567-1234-4234-8234-012345678925',
            caseId: returned.caseId, resolution: 'discard', note: 'No reparable' });
        assert.equal((await db.doc('secure_inventory/ACC-3').get()).data().stock, 1);
        assert.equal((await db.doc('secure_registers/cash').get()).data().balanceCents, 60000);
        await callable('closeAllRegisters', { countedCentsByMedium: { cash: 59000, transfer: 0, card: 0 } });
        const status = await callable('getRegisterStatus', {});
        assert.equal(status.cash.balanceCents, 60000);
        await assert.rejects(callable('openAllRegisters', {
            openingCentsByMedium: { cash: 0, transfer: 0, card: 0 },
            expectedBalancesCentsByMedium: { cash: 0, transfer: 0, card: 0 }
        }), /saldo de las cajas cambió/);
        console.log('Emuladores: salidas, fallados, devoluciones y saldos de caja verificados.');
    }

    if (process.argv.includes('--stock-only')) {
        await checkStockOperations();
        return;
    }

    const seller = await post(`${authUrl}:signUp?key=test`, {
        email: 'seller@example.test',
        password,
        returnSecureToken: true
    });
    await db.doc(`users/${seller.localId}`).set({ role: 'seller', active: true });
    await auth.setCustomUserClaims(seller.localId, { bestoreRole: 'seller' });
    const sellerLogin = await post(`${authUrl}:signInWithPassword?key=test`, {
        email: 'seller@example.test',
        password,
        returnSecureToken: true
    });
    const sellerImage = await uploadProductImage(projectId, seller.localId, sellerLogin.idToken);
    assert.equal(sellerImage.status, 403, 'un vendedor no debe poder subir imágenes administrativas');
    const anotherUserImage = await uploadProductImage(projectId, seller.localId, login.idToken);
    assert.equal(anotherUserImage.status, 403, 'un administrador no debe escribir en la ruta de otro usuario');

    await db.doc(`users/${created.localId}`).update({ active: false });
    const inactiveAdminImage = await uploadProductImage(projectId, created.localId, login.idToken);
    assert.equal(inactiveAdminImage.status, 403, 'un administrador inactivo no debe poder subir imágenes');
    await db.doc(`users/${created.localId}`).update({ active: true });

    await callable('setUserRole', { uid: seller.localId, role: 'admin' });
    assert.equal((await db.doc(`users/${seller.localId}`).get()).data().role, 'admin');
    assert.equal((await auth.getUser(seller.localId)).customClaims.bestoreRole, 'admin');
    const promotedLogin = await post(`${authUrl}:signInWithPassword?key=test`, {
        email: 'seller@example.test',
        password,
        returnSecureToken: true
    });
    const promotedImage = await uploadProductImage(projectId, seller.localId, promotedLogin.idToken);
    assert.equal(promotedImage.status, 200, 'un segundo administrador activo debe tener los mismos permisos de imagen');

    await db.doc('app_state/main').set({
        version: 2,
        products: [{ id: 'ACC-1', title: 'Cable', stock: 1, price: 1000, status: 'Activo' }],
        phones: [],
        sales: [{ id: 'TK-ANT', items: [{ id: 'ACC-1', quantity: 1, price: 1000 }], subtotal: 1000, total: 1000, paymentMethod: 'Efectivo/Transferencia' }]
    });
    const preview = await callable('previewLegacyMigration', {});
    assert.equal(preview.inventory.length, 1);
    assert.equal(preview.sales.length, 1);
    assert.equal(preview.saleIssues, 1);
    assert.equal((await db.doc('app_state/main').get()).data().sales.length, 1);
    await db.doc('app_state/main').update({ sales: [] });

    await callable('saveInventoryItem', { id: 'ACC-1', name: 'Cable', type: 'acc', active: true, stock: 1, priceCents: 100000 });
    assert.equal((await callable('listInventory', {}))[0].id, 'ACC-1');
    assert.equal((await callable('getRegisterStatus', {})).cash.open, false);
    await callable('openAllRegisters', { openingCentsByMedium: { cash: 0, transfer: 0, card: 0 } });
    assert.ok(Object.values(await callable('getRegisterStatus', {})).every(register => register.open));
    const request = {
        operationId: '01234567-1234-4234-8234-012345678901',
        items: [{ id: 'ACC-1', quantity: 1 }],
        payment: { cashCents: 100000, transferCents: 0, cardBaseCents: 0 }
    };
    const sale = await callable('recordSale', request);
    assert.equal((await callable('recordSale', request)).ticketId, sale.ticketId);
    const summaryBeforeReturn = await callable('getSalesSummary', {});
    assert.equal(summaryBeforeReturn.todayCount, 1);
    assert.equal(summaryBeforeReturn.todayCents, 100000);
    assert.equal(summaryBeforeReturn.totalCount, 1);
    assert.equal(summaryBeforeReturn.netCents, 100000);
    assert.equal((await db.doc('secure_inventory/ACC-1').get()).data().stock, 0);
    await callable('recordReturn', {
        operationId: '01234567-1234-4234-8234-012345678902',
        ticketId: sale.ticketId,
        items: [{ id: 'ACC-1', quantity: 1, restock: true }],
        reason: 'Cambio',
        source: { cash: 100000, transfer: 0, cardToCash: 0, cardToTransfer: 0 }
    });
    assert.equal((await db.doc('secure_inventory/ACC-1').get()).data().stock, 1);
    assert.equal((await db.doc('secure_registers/cash').get()).data().balanceCents, 0);
    const summaryAfterReturn = await callable('getSalesSummary', {});
    assert.equal(summaryAfterReturn.todayCents, 100000);
    assert.equal(summaryAfterReturn.totalCount, 1);
    assert.equal(summaryAfterReturn.netCents, 0);

    await db.doc('app_state/main').update({
        dailyDollarRate: 1590,
        phones: [{ id: 'PH-1', brand: 'Apple', model: '15', storage: '128GB', condition: 'Nuevo',
            currency: 'USD', priceUsd: 480, price: 763200, status: 'En Stock' }]
    });
    await callable('saveInventoryItem', { id: 'PH-1', name: 'Apple 15 128GB Nuevo', type: 'phone', active: true,
        stock: 1, currency: 'USD', priceUsd: 480, expectedDollarRate: 1590, priceCents: 76320000 });
    assert.equal((await callable('previewLegacyMigration', {})).inventoryIssues, 0);
    const directRate = await fetch(`http://${process.env.FIRESTORE_EMULATOR_HOST}/v1/projects/${projectId}/databases/(default)/documents/app_state/main?updateMask.fieldPaths=dailyDollarRate`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${login.idToken}` },
        body: JSON.stringify({ fields: { dailyDollarRate: { integerValue: '1800' } } })
    });
    assert.equal(directRate.status, 403, 'la cotización no debe poder modificarse sin el backend');
    const quoteId = '01234567-1234-4234-8234-012345678903';
    const quote = await callable('quotePhone', { id: 'PH-1', quoteId });
    assert.equal(quote.priceCents, 76320000);
    await callable('updateDollarRate', { rate: 1700 });
    assert.equal((await db.doc('secure_inventory/PH-1').get()).data().priceCents, 81600000);
    const phoneRequest = {
        operationId: '01234567-1234-4234-8234-012345678904',
        items: [{ id: 'PH-1', quantity: 1, quoteId }],
        payment: { cashCents: 76320000, transferCents: 0, cardBaseCents: 0 }
    };
    const phoneSale = await callable('recordSale', phoneRequest);
    assert.equal(phoneSale.items[0].unitPriceCents, 76320000);
    assert.equal((await callable('recordSale', phoneRequest)).ticketId, phoneSale.ticketId);
    assert.equal((await db.doc('secure_sales/' + phoneSale.ticketId).get()).data().items[0].unitPriceCents, 76320000);
    const closeResult = await callable('closeAllRegisters', {
        countedCentsByMedium: { cash: 76320000, transfer: 0, card: 0 }
    });
    assert.deepEqual(closeResult.differences, { cash: 0, transfer: 0, card: 0 });
    assert.ok(Object.values(await callable('getRegisterStatus', {})).every(register => !register.open));

    const accountSale = await callable('recordSale', {
        operationId: '01234567-1234-4234-8234-012345678905',
        customerName: 'Cliente de prueba', account: true, items: [{ id: 'ACC-1', quantity: 1 }],
        payment: { cashCents: 0, transferCents: 0, cardBaseCents: 0 }
    });
    assert.equal((await db.doc('secure_inventory/ACC-1').get()).data().stock, 0);
    await callable('saveInventoryItem', { id: 'ACC-1', name: 'Cable', type: 'acc', active: true, stock: 0, priceCents: 150000 });
    assert.equal((await callable('listCustomerDebts', {}))[0].balanceCents, 150000);
    await assert.rejects(callable('deleteInventoryItem', { id: 'ACC-1' }), /deudas cuyo precio/);
    await callable('openAllRegisters', { openingCentsByMedium: { cash: 0, transfer: 0, card: 0 } });
    const debtPayment = {
        operationId: '01234567-1234-4234-8234-012345678906', ticketId: accountSale.ticketId, expectedTotalCents: 150000,
        payment: { cashCents: 30000, transferCents: 0, cardBaseCents: 0 }
    };
    assert.equal((await callable('recordCustomerDebtPayment', debtPayment)).balanceCents, 120000);
    await callable('recordCustomerDebtPayment', debtPayment);
    assert.equal((await db.doc('secure_registers/cash').get()).data().balanceCents, 30000);
    await callable('saveInventoryItem', { id: 'ACC-1', name: 'Cable', type: 'acc', active: true, stock: 0, priceCents: 200000 });
    const [debt] = await callable('listCustomerDebts', {});
    assert.equal(debt.totalCents, 150000);
    assert.equal(debt.balanceCents, 120000);
    assert.equal(debt.payments.length, 1);
    await callable('closeAllRegisters', { countedCentsByMedium: { cash: 30000, transfer: 0, card: 0 } });

    await callable('saveInventoryItem', { id: 'ACC-2', name: 'Funda', type: 'acc', active: true, stock: 1, priceCents: 50000 });
    await callable('openAllRegisters', { openingCentsByMedium: { cash: 0, transfer: 0, card: 0 } });
    const paidSale = await callable('recordSale', {
        operationId: '01234567-1234-4234-8234-012345678907', items: [{ id: 'ACC-2', quantity: 1 }],
        payment: { cashCents: 50000, transferCents: 0, cardBaseCents: 0 }
    });
    const returned = await callable('createReturnCredit', {
        operationId: '01234567-1234-4234-8234-012345678908', ticketId: paidSale.ticketId,
        customerName: 'Cliente de prueba', reason: 'Cambio', items: [{ id: 'ACC-2', quantity: 1, restock: true }]
    });
    const credits = await callable('listReturnCredits', {});
    assert.equal(credits[0].balanceCents, 50000);
    assert.ok(Number.isFinite(Date.parse(credits[0].createdAt)));
    await callable('saveInventoryItem', { id: 'ACC-2', name: 'Funda', type: 'acc', active: true, stock: 1, priceCents: 80000 });
    const resolution = {
        operationId: '01234567-1234-4234-8234-012345678909', creditId: returned.creditId,
        expectedBalanceCents: 50000, items: [{ id: 'ACC-2', quantity: 1, expectedPriceCents: 80000 }],
        remainder: 'keep', payment: { cashCents: 0, transferCents: 0, cardBaseCents: 0 }
    };
    assert.equal((await callable('resolveReturnCredit', resolution)).balanceCents, 0);
    assert.equal((await callable('resolveReturnCredit', resolution)).valueCents, 50000);
    assert.equal((await db.doc('secure_inventory/ACC-2').get()).data().stock, 0);
    assert.equal((await db.doc('secure_registers/cash').get()).data().balanceCents, 50000);
    assert.equal((await callable('listReturnCredits', {}))[0].history.length, 1);
    await callable('getSalesSummary', {});
    await callable('closeAllRegisters', { countedCentsByMedium: { cash: 50000, transfer: 0, card: 0 } });

    await checkStockOperations();

    await db.doc('app_state/main').update({ products: [
        { id: 'ACC-1', title: 'Cable', stock: 0 }, { id: 'ACC-2', title: 'Funda', stock: 0 }
    ] });
    const beforeDeletionSale = (await db.doc(`secure_sales/${paidSale.ticketId}`).get()).data();
    assert.equal((await callable('deleteInventoryItem', { id: 'ACC-2' })).id, 'ACC-2');
    assert.equal((await db.doc('secure_inventory/ACC-2').get()).exists, false);
    assert.equal((await db.doc('app_state/main').get()).data().products.some(item => item.id === 'ACC-2'), false);
    assert.deepEqual((await db.doc(`secure_sales/${paidSale.ticketId}`).get()).data(), beforeDeletionSale);
    assert.equal((await callable('deleteInventoryItem', { id: 'ACC-1' })).id, 'ACC-1');
    assert.equal((await callable('listCustomerDebts', {}))[0].balanceCents, 120000);
    console.log('Emuladores: permisos, inventario, cajas, ventas, devoluciones, canjes y cuenta corriente verificadas.');
}

main().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
