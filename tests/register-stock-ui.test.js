const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

function createApp() {
    const stored = new Map();
    const elements = new Map();
    const context = {
        tailwind: {}, window: {}, console: { error() {} },
        firebase: {
            initializeApp() {},
            firestore: () => ({ collection: () => ({ doc: () => ({}) }) }),
            auth: () => ({ currentUser: { uid: 'seller' } })
        },
        localStorage: {
            getItem(key) { return stored.get(key) || null; },
            setItem(key, value) { stored.set(key, value); },
            removeItem(key) { stored.delete(key); }
        },
        document: {
            querySelectorAll() { return []; },
            getElementById(id) {
                if (!elements.has(id)) elements.set(id, {
                    innerHTML: '', textContent: '', value: '', disabled: false,
                    classList: { add() {}, remove() {}, toggle() {} }, reset() {}
                });
                return elements.get(id);
            }
        }
    };
    vm.createContext(context);
    vm.runInContext(fs.readFileSync(path.join(__dirname, '../public/js/app.js'), 'utf8'), context);
    context.showToast = () => {};
    context.isAdmin = () => true;
    return { context, elements, stored };
}

test('la gestión de fallados está en el dashboard y explica cómo registrar productos vendidos', () => {
    const html = fs.readFileSync(path.join(__dirname, '../public/index.html'), 'utf8');
    const dashboard = html.match(/<section id="view-dashboard"[\s\S]*?<\/section>/)[0];
    const inventory = html.match(/<section id="view-inventory-acc"[\s\S]*?<\/section>/)[0];
    const categories = html.match(/<section id="view-categories"[\s\S]*?<\/section>/)[0];
    for (const id of ['stockManagementCard', 'stockWithdrawalForm', 'defectiveStockList', 'retryStockOperation']) {
        assert.match(dashboard, new RegExp(`id="${id}"`));
        assert.doesNotMatch(inventory, new RegExp(`id="${id}"`));
        assert.doesNotMatch(categories, new RegExp(`id="${id}"`));
        assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) || []).length, 1);
    }
    assert.match(dashboard, /productos probados[\s\S]*descuenta stock/);
    assert.match(dashboard, /productos ya vendidos[\s\S]*historial de ventas[\s\S]*Apartar como fallado/);
});

test('la gestión de fallados se actualiza al entrar al dashboard y conserva la actualización del inventario', () => {
    const { context } = createApp();
    let refreshes = 0;
    context.refreshStockManagement = () => { refreshes++; };
    context.renderDashboard = () => {};
    context.refreshSalesSummary = () => {};
    context.refreshSecureRegisters = async () => {};
    context.refreshCustomerDebts = () => {};
    context.refreshReturnCredits = () => {};
    context.switchTab('inventory-acc');
    assert.equal(refreshes, 1);
    context.switchTab('dashboard');
    assert.equal(refreshes, 2);
});

test('las tarjetas y apertura sugieren el saldo calculado del último cierre, no el conteo', async () => {
    const { context, elements } = createApp();
    const statuses = {
        cash: { open: false, balanceCents: 12345, openingCents: 10000, countedCents: 10000 },
        transfer: { open: false, balanceCents: 456, openingCents: 0 },
        card: { open: false, balanceCents: 789, openingCents: 0 }
    };
    context.callSecureFunction = async name => {
        assert.equal(name, 'getRegisterStatus');
        return statuses;
    };
    await context.openRegisterManager();
    assert.equal(elements.get('openingCashInput').value, '123.45');
    assert.equal(elements.get('openingTransferInput').value, '4.56');
    assert.equal(elements.get('openingCardInput').value, '7.89');
    assert.match(elements.get('cashRegisterCardStatus').textContent, /Último saldo calculado/);
    assert.equal(elements.get('openAllRegistersButton').disabled, false);
    context.callSecureFunction = async () => { throw new Error('Sin conexión'); };
    await context.openRegisterManager();
    assert.equal(elements.get('openAllRegistersButton').disabled, true);
    assert.match(elements.get('cashRegisterCardStatus').textContent, /sin consultar/);
});

test('abrir cajas envía los saldos anteriores junto al saldo inicial editable', async () => {
    const { context, elements } = createApp();
    const statuses = {
        cash: { open: false, balanceCents: 500, openingCents: 0 },
        transfer: { open: false, balanceCents: 100, openingCents: 0 },
        card: { open: false, balanceCents: 0, openingCents: 0 }
    };
    let opening;
    context.requireAdmin = () => true;
    context.callSecureFunction = async (name, payload) => {
        if (name === 'getRegisterStatus') return statuses;
        opening = JSON.parse(JSON.stringify(payload));
        return {};
    };
    await context.openRegisterManager();
    elements.get('openingCashInput').value = '3';
    await context.openAllSecureRegisters();
    assert.deepEqual(opening, {
        openingCentsByMedium: { cash: 300, transfer: 100, card: 0 },
        expectedBalancesCentsByMedium: { cash: 500, transfer: 100, card: 0 }
    });
});

test('un movimiento incierto de stock se reintenta con la misma operación', async () => {
    const { context, stored } = createApp();
    const calls = [];
    context.refreshStockManagement = async () => {};
    context.callSecureFunction = async (name, payload) => {
        calls.push({ name, payload: JSON.parse(JSON.stringify(payload)) });
        if (calls.length === 1) throw new Error('Respuesta incierta');
        return {};
    };
    const payload = { operationId: '01234567-1234-4234-8234-012345678901', id: 'A', quantity: 1, reason: 'gift', note: 'Sorteo' };
    await context.queueStockOperation('recordStockWithdrawal', payload);
    assert.equal(stored.size, 1);
    await context.queueStockOperation('recordStockWithdrawal', { ...payload, quantity: 2 });
    assert.equal(calls.length, 1);
    await context.retryStockOperation();
    assert.deepEqual(calls[0], calls[1]);
    assert.equal(stored.size, 0);
});

test('el formulario de salida envía el producto, la cantidad y el motivo elegidos', async () => {
    const { context } = createApp();
    let sent;
    context.createOperationId = () => '01234567-1234-4234-8234-012345678901';
    context.queueStockOperation = async (name, payload) => { sent = { name, payload }; };
    await context.submitStockWithdrawal({ preventDefault() {}, currentTarget: { elements: {
        productId: { value: 'A' }, quantity: { value: '2' }, reason: { value: 'gift' }, note: { value: ' Sorteo ' }
    } } });
    assert.equal(sent.name, 'recordStockWithdrawal');
    assert.equal(sent.payload.id, 'A');
    assert.equal(sent.payload.quantity, 2);
    assert.equal(sent.payload.reason, 'gift');
    assert.equal(sent.payload.note, 'Sorteo');
});

test('los fallados muestran datos escapados y las opciones de resolución', async () => {
    const { context, elements } = createApp();
    context.refreshSecureInventory = async () => {};
    context.renderAccTable = () => {};
    context.renderDashboard = () => {};
    context.renderPOSItemsGrid = () => {};
    context.callSecureFunction = async () => [{
        caseId: '01234567-1234-4234-8234-012345678901',
        name: '<Cable>', quantity: 1, source: 'return', ticketNumber: 10, note: '<Falla>'
    }];
    await context.refreshStockManagement();
    const html = elements.get('defectiveStockList').innerHTML;
    assert.match(html, /&lt;Cable&gt;/);
    assert.match(html, /&lt;Falla&gt;/);
    assert.match(html, /Ticket #10/);
    assert.match(html, /Reponer en stock/);
    assert.match(html, /Dar de baja/);
});
