tailwind.config = {
    darkMode: 'class',
    theme: {
        extend: {
            colors: {
                bonewhite: {
                    50: '#fffdfa',
                    100: '#f5ebe1',
                    200: '#edddcc',
                    300: '#dfc9b5',
                    border: '#edddcc'
                },
                slate: {
                    50: '#fffdfa',
                    100: '#f5ebe1',
                    200: '#edddcc',
                    300: '#dfc9b5',
                    400: '#9c907f',
                    500: '#647262',
                    600: '#386046',
                    700: '#1e4a32',
                    800: '#0d4b2f',
                    900: '#003223'
                },
                brand: {
                    50: '#fff0e5',
                    100: '#ffe0c7',
                    500: '#ff7c29',
                    600: '#ff6400',
                    700: '#d85300',
                    accent: '#ff6400',
                    emerald: '#8cc850',
                    amber: '#ff6400'
                },
                emerald: {
                    50: '#eff8e7',
                    100: '#ddf0cc',
                    200: '#c5e7a9',
                    300: '#a9d77c',
                    500: '#8cc850',
                    600: '#75ad3d',
                    700: '#5b8e2e',
                    800: '#3f6d23',
                    900: '#003223'
                },
                purple: {
                    50: '#eff8e7',
                    100: '#ddf0cc',
                    500: '#8cc850',
                    600: '#75ad3d',
                    700: '#5b8e2e',
                    800: '#3f6d23'
                },
                amber: {
                    50: '#fff0e5',
                    100: '#ffe0c7',
                    200: '#ffc18f',
                    300: '#ffa45d',
                    500: '#ff7c29',
                    600: '#ff6400',
                    700: '#d85300',
                    800: '#a94000',
                    900: '#003223'
                },
                indigo: {
                    50: '#eff8e7',
                    500: '#8cc850',
                    600: '#75ad3d',
                    700: '#5b8e2e',
                    800: '#3f6d23'
                },
                slatecard: '#ffffff'
            },
            fontFamily: {
                sans: ['Plus Jakarta Sans', 'Inter', 'sans-serif']
            }
        }
    }
};

const firebaseConfig = {
    apiKey: 'AIzaSyCAgEZ7fMqmUEJqGFgr28ps-HzNXElFvag',
    authDomain: 'be-store-app.firebaseapp.com',
    projectId: 'be-store-app',
    storageBucket: 'be-store-app.firebasestorage.app',
    messagingSenderId: '686258928047',
    appId: '1:686258928047:web:a4e40edee6e68f7716975a',
    measurementId: 'G-PNCHZX98YC'
};

firebase.initializeApp(firebaseConfig);
const db = firebase.firestore();
const appStateRef = db.collection('app_state').doc('main');
let currentUserProfile = null;
let CATEGORIES = [
    { id: 'fundas', name: 'Fundas & Covers' },
    { id: 'proteccion', name: 'Vidrios Templados' },
    { id: 'cargadores', name: 'Cargadores & Cables' },
    { id: 'audio', name: 'Audio & Auriculares' }
];
const CARD_PLANS = {
    'phone-mp-3': { label: 'Mercado Pago - 3 cuotas', provider: 'mp', rate: 0.062 },
    'phone-mp-6': { label: 'Mercado Pago - 6 cuotas', provider: 'mp', rate: 0.103 },
    'phone-mp-9': { label: 'Mercado Pago - 9 cuotas', provider: 'mp', rate: 0.153 },
    'phone-mp-12': { label: 'Mercado Pago - 12 cuotas', provider: 'mp', rate: 0.195 },
    'phone-pampa-4': { label: 'Banco Pampa - 4 cuotas', provider: 'pampa', rate: 0.02 },
    'phone-pampa-20': { label: 'Banco Pampa - 20 cuotas', provider: 'pampa', rate: 0.245 }
};
const MERCADO_PAGO_BASE_COMMISSION_RATE = 0.0435;
const MERCADO_PAGO_VAT_RATE = 0.21;
const DATA_VERSION = 2;
let CASE_SUBCATEGORIES = [
    { id: 'transparente', name: 'Transparente' },
    { id: 'rigida', name: 'Rígida' },
    { id: 'silicona', name: 'Silicona' },
    { id: 'dibujos', name: 'Diseños / Dibujos' }
];
const PROTECTION_SUBCATEGORIES = [
    { id: '9d', name: '9D' },
    { id: 'antiespia', name: 'Antiespía' },
    { id: 'matte', name: 'Matte' },
    { id: 'hidrogel-matte', name: 'Hidrogel Matte' },
    { id: 'hidrogel-clear-aaa', name: 'Hidrogel Clear AAA' }
];
let PHONE_ISSUES = [
    { id: 'pantalla-cambiada', name: 'Pantalla cambiada' },
    { id: 'sin-faceid', name: 'Sin Face ID / Touch ID' },
    { id: 'tapa-trasera-rota', name: 'Tapa trasera rota' },
    { id: 'camara-con-detalles', name: 'Cámara con detalles' },
    { id: 'marcas-de-uso', name: 'Marcas de uso visibles' }
];
let IPHONE_TRADE_IN_RATES = [];

/* Empty initial state: inventory is entered manually by an administrator. */
        let PRODUCTS = [];
        let PHONES = [];
        let SALES = [];
        let CLIENTS = [];
        let SUPPLIERS = [];
        let supplierPaymentsRequest = 0;
        let supplierPaymentPendingRestoredFor = null;
        let cashRegister = { date: '', openingCash: 0, open: false };
        let secureRegisters = {
            cash: { open: false, balanceCents: 0, openingCents: 0 },
            transfer: { open: false, balanceCents: 0, openingCents: 0 },
            card: { open: false, balanceCents: 0, openingCents: 0 }
        };
        let secureRegistersLoaded = false;
        let secureRegistersRequest = 0;
        let registerManagerReady = false;
        let salesSummaryRequest = 0;
        let customerDebtsRequest = 0;
        let customerDebtPaymentInProgress = false;
        let returnCreditsRequest = 0;
        let returnOperationInProgress = false;
        let returnEntrySale = null;
        let returnResolution = null;
        let salesSummaryTimer = null;
        let loadedSalesRevision = 0;
        let editableSale = null;
        let editSaleInventory = [];
        let editSaleSubmitting = false;
        let dailyDollarRate = 0;
        let openCategoryId = null;
        let productDeletionInProgress = false;

        let posState = {
            ticket: [],
            paymentMethod: 'transfer',
            selectedCategory: 'ALL',
            phoneConditionFilter: 'ALL'
        };

        let pendingSaleId = null;
        let posOperationInProgress = false;
        let saleFinalizationInProgress = false;
        let passwordChangeInProgress = false;
        let passwordResultPreviousFocus = null;
        const receiptSellerNames = new Map();
        const receiptSellerRequests = new Map();
        let posQuoteInProgress = false;
        let activeTradeInValuation = 0;
        let activeTradeInValuationUsd = 0;
        let lastCreatedSale = null;
        let productFeedbackTimer = null;
        let systemClockTimer = null;

        /* INITIALIZATION ON LOAD */
        window.onload = async function() {
            await firebase.auth().setPersistence(firebase.auth.Auth.Persistence.LOCAL);
            firebase.auth().onAuthStateChanged(async user => {
                if (!user || currentUserProfile) return;
                try {
                    await finishLogin(user);
                } catch (error) {
                    console.error('No se pudo restaurar la sesión:', error);
                    await firebase.auth().signOut();
                    currentUserProfile = null;
                    document.getElementById('authScreen').classList.remove('hidden');
                    showAuthMessage(error.message || 'No se pudo restaurar tu sesión. Ingresá nuevamente.');
                }
            });
            await initializeAuthentication();
        };

        function nickEmail(nick) {
            return `${nick.trim().toLowerCase()}@bestore.local`;
        }

        function togglePasswordVisibility(inputId, buttonId) {
            const input = document.getElementById(inputId);
            const button = document.getElementById(buttonId);
            const icon = button.querySelector('i');
            const isPassword = input.type === 'password';

            input.type = isPassword ? 'text' : 'password';
            icon.classList.toggle('fa-eye', !isPassword);
            icon.classList.toggle('fa-eye-slash', isPassword);
            button.setAttribute('aria-label', isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña');
            button.setAttribute('title', isPassword ? 'Ocultar contraseña' : 'Mostrar contraseña');
        }

        function setLoginLoading(isLoading) {
            const form = document.getElementById('loginForm');
            const credentials = document.getElementById('loginCredentials');
            form.querySelectorAll('input, button').forEach(control => {
                control.disabled = isLoading;
            });
            credentials.classList.toggle('opacity-50', isLoading);
            document.getElementById('loginLoadingSpinner').classList.toggle('hidden', !isLoading);
            document.getElementById('loginSubmitLabel').textContent = isLoading ? 'Ingresando…' : 'Ingresar';
            document.getElementById('loginSubmitButton').setAttribute('aria-busy', String(isLoading));
        }

        async function initializeAuthentication() {
            try {
                const users = await db.collection('users').limit(1).get();
                if (users.empty) {
                    document.getElementById('loginForm').classList.add('hidden');
                    document.getElementById('setupAdminForm').classList.remove('hidden');
                }
            } catch (error) {
                showAuthMessage('No se pudo conectar con Firebase.');
            }
        }

        async function setupFirstAdmin(event) {
            event.preventDefault();
            const nick = document.getElementById('setupNick').value.trim();
            const password = document.getElementById('setupPassword').value;
            try {
                const credential = await firebase.auth().createUserWithEmailAndPassword(nickEmail(nick), password);
                await db.collection('users').doc(credential.user.uid).set({ nick, role: 'admin', active: true, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                await finishLogin(credential.user);
            } catch (error) {
                showAuthMessage(error.message);
            }
        }

        async function loginUser(event) {
            event.preventDefault();
            const nick = document.getElementById('loginNick').value.trim();
            setLoginLoading(true);
            try {
                const credential = await firebase.auth().signInWithEmailAndPassword(nickEmail(nick), document.getElementById('loginPassword').value);
                await finishLogin(credential.user);
            } catch (error) {
                if (currentUserProfile) {
                    await firebase.auth().signOut();
                    currentUserProfile = null;
                }
                document.getElementById('authScreen').classList.remove('hidden');
                const isCredentialError = typeof error.code === 'string' && error.code.startsWith('auth/');
                showAuthMessage(isCredentialError ? 'Nick o clave incorrectos.' : (error.message || 'No se pudo iniciar sesión. Intenta nuevamente.'));
            } finally {
                setLoginLoading(false);
            }
        }

        async function finishLogin(user) {
            const profile = await db.collection('users').doc(user.uid).get();
            if (!profile.exists) {
                await firebase.auth().signOut();
                throw new Error('Usuario sin perfil asignado. Consulte a un administrador.');
            }
            const token = await user.getIdTokenResult();
            currentUserProfile = { ...profile.data(), bestoreRole: token.claims.bestoreRole || null };
            if (currentUserProfile.active === false) {
                await firebase.auth().signOut();
                currentUserProfile = null;
                showAuthMessage('Este usuario fue desactivado. Consulte a un administrador.');
                return;
            }
            const roleLabel = isAdmin() ? 'Admin' : isSeller() ? 'Vendedor' : 'Permisos pendientes';
            document.getElementById('currentUserName').textContent = `${currentUserProfile.nick} (${roleLabel})`;
            if (!isAdmin() && !isSeller()) {
                showToast('El perfil y los permisos seguros no coinciden. Solicita a un administrador que vuelva a asignar tu rol.');
            }
            await loadLocalState();
            let inventoryRefreshed = false;
            try {
                await refreshSecureInventory();
                inventoryRefreshed = true;
                await refreshSecureRegisters();
            } catch (error) {
                console.error('No se pudo consultar el inventario y las cajas seguras:', error);
                showToast('No se pudo consultar el backend seguro. Las ventas nuevas requieren que las funciones estén disponibles y el inventario migrado.');
            }
            document.getElementById('authScreen').classList.add('hidden');
            switchTab('dashboard');
            normalizeCommercialData();
            restoreTicketDraft(user.uid, inventoryRefreshed);
            try {
                await assignMissingTicketNumbers();
            } catch (error) {
                console.error('No se pudieron numerar las ventas anteriores:', error);
                showToast('No se pudieron numerar las ventas anteriores. Inicia sesión nuevamente para reintentar.');
            }
            document.getElementById('dailyDollarRate').value = dailyDollarRate || '';
            updatePhonePriceLabel();
            startSystemClock();
            renderDashboard();
            refreshSalesSummary();
            if (salesSummaryTimer) clearInterval(salesSummaryTimer);
            salesSummaryTimer = setInterval(() => {
                if (!document.getElementById('view-dashboard').classList.contains('hidden')) {
                    refreshSalesSummary();
                    refreshSecureRegisters().catch(error => console.error('No se pudo actualizar el estado de las cajas:', error));
                    if (!document.activeElement?.closest?.('#customerDebtsList form')) refreshCustomerDebts();
                    if (!returnResolution) refreshReturnCredits();
                }
            }, 60000);
            renderAccTable();
            renderPhonesTable();
            renderSalesTable();
            renderPOSCategories();
            renderPOSItemsGrid();
            renderPOSTicket();
            setPOSPaymentMethod(posState.paymentMethod);
            renderCategorySelects();
            renderCategoriesPage();
            renderClients();
            renderSuppliers();
            await loadIphoneTradeInRates();
            updateCanjeModelOptions();
            applyRoleAccess();
            if (pendingSaleId) reprintReceipt(pendingSaleId);
        }

        function showAuthMessage(message) {
            document.getElementById('authMessage').textContent = message;
        }

        function isAdmin() {
            return currentUserProfile?.active === true && currentUserProfile?.role === 'admin' && currentUserProfile?.bestoreRole === 'admin';
        }

        function isSeller() {
            return currentUserProfile?.active === true && currentUserProfile?.role === 'seller' && currentUserProfile?.bestoreRole === 'seller';
        }

        function requireAdmin() {
            if (!isAdmin()) showToast('Solo un administrador puede realizar esta acción.');
            return isAdmin();
        }

        function applyRoleAccess() {
            const adminOnlyElements = [
                document.getElementById('quickProductButton'),
                document.getElementById('dashboardQuickProductButton'),
                document.getElementById('dashboardNewPhoneButton'),
                document.getElementById('newProductButton'),
                document.getElementById('newPhoneButton'),
                document.getElementById('newCategoryButton'),
                document.getElementById('intakeUsedPhoneButton'),
                document.getElementById('previewMigrationButton'),
                document.getElementById('nav-suppliers'),
                ...document.querySelectorAll('[data-tab-nav="suppliers"]'),
                document.getElementById('supplierFormCard')
            ];
            adminOnlyElements.filter(Boolean).forEach(element => element.classList.toggle('hidden', !isAdmin()));
            const dollarInput = document.getElementById('dailyDollarRate');
            dollarInput.disabled = !isAdmin();
            dollarInput.classList.toggle('cursor-not-allowed', !isAdmin());
        }

        async function logoutUser() {
            salesSummaryRequest += 1;
            secureRegistersRequest += 1;
            secureRegistersLoaded = false;
            stockManagementRequest += 1;
            if (salesSummaryTimer) clearInterval(salesSummaryTimer);
            salesSummaryTimer = null;
            await firebase.auth().signOut();
            if (systemClockTimer) clearInterval(systemClockTimer);
            systemClockTimer = null;
            receiptSellerNames.clear();
            receiptSellerRequests.clear();
            currentUserProfile = null;
            posState.ticket = [];
            pendingSaleId = null;
            posOperationInProgress = false;
            document.getElementById('authScreen').classList.remove('hidden');
        }

        function openUserModal() {
            if (!requireAdmin()) return;
            renderUserList();
            document.getElementById('userModal').classList.remove('hidden');
        }

        function closeUserModal() {
            if (passwordChangeInProgress) return;
            document.getElementById('userModal').classList.add('hidden');
            cancelUserEdit();
            cancelPasswordEdit();
        }

        async function renderUserList() {
            if (!requireAdmin()) return;
            const snapshot = await db.collection('users').orderBy('nick').get();
            document.getElementById('userList').innerHTML = snapshot.docs.map(doc => {
                const user = doc.data();
                const isCurrentUser = doc.id === firebase.auth().currentUser?.uid;
                const status = user.active === false ? 'Inactivo' : 'Activo';
                return `<div class="flex items-center justify-between gap-2 bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs ${user.active === false ? 'opacity-60' : ''}">
                    <div class="min-w-0"><p class="font-bold text-slate-900 truncate">${user.nick} <span class="font-medium text-slate-500">· ${user.role === 'admin' ? 'Admin' : 'Vendedor'}</span></p><p class="text-[10px] ${user.active === false ? 'text-red-600' : 'text-emerald-600'}">${status}${isCurrentUser ? ' · Tu usuario' : ''}</p></div>
                    <div class="flex shrink-0 gap-1"><button onclick="startUserEdit('${doc.id}', '${user.nick}', '${user.role}')" class="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg" title="Editar usuario"><i class="fa-solid fa-pen"></i></button>${firebase.auth().currentUser?.uid === '67V2bdleU2bZaazTtoZUvafJTsL2' && !isCurrentUser ? `<button onclick="startPasswordEdit('${doc.id}')" class="p-1.5 text-brand-600 hover:bg-brand-50 rounded-lg" title="Cambiar clave"><i class="fa-solid fa-key"></i></button>` : ''}${!isCurrentUser && user.active !== false ? `<button onclick="deactivateUser('${doc.id}', '${user.nick}')" class="p-1.5 text-red-600 hover:bg-red-50 rounded-lg" title="Desactivar usuario"><i class="fa-solid fa-user-slash"></i></button>` : user.active === false ? `<button onclick="reactivateUser('${doc.id}', '${user.nick}')" class="p-1.5 text-emerald-600 hover:bg-emerald-50 rounded-lg" title="Reactivar usuario"><i class="fa-solid fa-user-check"></i></button>` : ''}</div>
                </div>`;
            }).join('');
        }

        async function startPasswordEdit(userId) {
            if (passwordChangeInProgress) return;
            if (!requireAdmin() || firebase.auth().currentUser?.uid !== '67V2bdleU2bZaazTtoZUvafJTsL2') return;
            try {
                const user = await db.collection('users').doc(userId).get();
                if (!user.exists) throw new Error('El usuario no existe.');
                document.getElementById('passwordUserId').value = userId;
                document.getElementById('passwordUserNick').textContent = user.data().nick;
                document.getElementById('passwordNewValue').value = '';
                resetPasswordVisibility('passwordNewValue', 'togglePasswordNewValue');
                document.getElementById('changePasswordForm').classList.remove('hidden');
            } catch (error) {
                console.error('No se pudo consultar el usuario:', error);
                showToast(error.message || 'No se pudo consultar el usuario.');
            }
        }

        function cancelPasswordEdit() {
            if (passwordChangeInProgress) return;
            document.getElementById('changePasswordForm').classList.add('hidden');
            document.getElementById('passwordUserId').value = '';
            document.getElementById('passwordNewValue').value = '';
            resetPasswordVisibility('passwordNewValue', 'togglePasswordNewValue');
        }

        function resetPasswordVisibility(inputId, buttonId) {
            const input = document.getElementById(inputId);
            if (input.type !== 'password') togglePasswordVisibility(inputId, buttonId);
        }

        function showPasswordResult(title, message) {
            passwordResultPreviousFocus = document.activeElement;
            document.getElementById('passwordResultTitle').textContent = title;
            document.getElementById('passwordResultMessage').textContent = message;
            document.getElementById('passwordResultModal').classList.remove('hidden');
            document.getElementById('passwordResultAccept').focus();
        }

        function closePasswordResult() {
            document.getElementById('passwordResultModal').classList.add('hidden');
            if (passwordResultPreviousFocus?.isConnected && passwordResultPreviousFocus.getClientRects().length) {
                passwordResultPreviousFocus.focus();
            } else {
                document.getElementById('closeUserModalButton').focus();
            }
            passwordResultPreviousFocus = null;
        }

        function handlePasswordResultKey(event) {
            if (event.key === 'Escape') closePasswordResult();
            if (event.key === 'Tab') {
                event.preventDefault();
                document.getElementById('passwordResultAccept').focus();
            }
        }

        function passwordChangeErrorMessage(error) {
            const code = String(error.code || '').replace(/^functions\//, '').toLowerCase();
            const message = typeof error.message === 'string' ? error.message.trim() : '';
            if (message && !/^(internal|unknown|unavailable|deadline-exceeded|not-found)$/i.test(message)) return message;
            if (code === 'unauthenticated') return 'La sesión venció. Inicia sesión nuevamente antes de cambiar la clave.';
            if (code === 'permission-denied') return 'Solo el superusuario BeStore activo puede cambiar claves.';
            if (code === 'not-found') return 'No se encontró la función para cambiar claves. Verifica que el backend esté desplegado.';
            return 'No se pudo confirmar el cambio de clave. Comprueba el acceso con la nueva clave antes de reintentar y verifica la conexión con el servidor.';
        }

        async function changeUserPassword(event) {
            event.preventDefault();
            if (!requireAdmin() || firebase.auth().currentUser?.uid !== '67V2bdleU2bZaazTtoZUvafJTsL2') return;
            if (passwordChangeInProgress) return;
            const button = document.getElementById('changePasswordSubmit');
            const uid = document.getElementById('passwordUserId').value;
            passwordChangeInProgress = true;
            button.disabled = true;
            button.textContent = 'Cambiando clave…';
            let success = false;
            let resultMessage;
            try {
                const result = await callSecureFunction('setUserPassword', {
                    uid,
                    password: document.getElementById('passwordNewValue').value
                });
                if (!result || result.uid !== uid || !result.operationId) {
                    throw new Error('No se pudo confirmar la respuesta del servidor. Comprueba el acceso con la nueva clave antes de reintentar.');
                }
                success = true;
                resultMessage = 'La clave nueva se aplicó correctamente. El usuario ya puede iniciar sesión con ella.';
            } catch (error) {
                console.error('No se pudo cambiar la clave:', error);
                resultMessage = passwordChangeErrorMessage(error);
            } finally {
                passwordChangeInProgress = false;
                button.disabled = false;
                button.textContent = 'Cambiar clave';
            }
            if (success) cancelPasswordEdit();
            showPasswordResult(success ? 'Clave actualizada' : 'No se pudo confirmar el cambio de clave', resultMessage);
        }

        async function createUser(event) {
            event.preventDefault();
            if (!requireAdmin()) return;
            const nick = document.getElementById('newUserNick').value.trim();
            const password = document.getElementById('newUserPassword').value;
            const role = document.getElementById('newUserRole').value;
            const secondaryApp = firebase.initializeApp(firebaseConfig, `seller-${Date.now()}`);
            let accountCreated = false;
            try {
                const credential = await secondaryApp.auth().createUserWithEmailAndPassword(nickEmail(nick), password);
                accountCreated = true;
                await db.collection('users').doc(credential.user.uid).set({ nick, role, active: true, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
                await callSecureFunction('setUserRole', { uid: credential.user.uid, role });
                document.getElementById('newUserNick').value = '';
                document.getElementById('newUserPassword').value = '';
                await renderUserList();
                showToast('Usuario registrado correctamente.');
            } catch (error) {
                console.error('No se pudo completar el alta y asignar permisos al usuario:', error);
                showToast(error.code === 'auth/email-already-in-use'
                    ? 'Ese nick ya está registrado.'
                    : accountCreated
                        ? 'La cuenta se creó, pero no se confirmaron sus permisos. Revisa el usuario y reintenta la asignación desde el panel.'
                        : (error.message || 'No se pudo registrar el usuario.'));
            } finally {
                try {
                    await secondaryApp.delete();
                } catch (error) {
                    console.error('No se pudo cerrar la sesión secundaria de creación de usuarios:', error);
                }
            }
        }

        function startUserEdit(userId, nick, role) {
            if (!requireAdmin()) return;
            document.getElementById('editingUserId').value = userId;
            document.getElementById('editingUserNick').textContent = nick;
            document.getElementById('editingUserRole').value = role;
            document.getElementById('editUserForm').classList.remove('hidden');
        }

        function cancelUserEdit() {
            document.getElementById('editUserForm').classList.add('hidden');
            document.getElementById('editingUserId').value = '';
        }

        async function updateUser(event) {
            event.preventDefault();
            if (!requireAdmin()) return;
            const userId = document.getElementById('editingUserId').value;
            const role = document.getElementById('editingUserRole').value;
            if (userId === firebase.auth().currentUser?.uid && role !== 'admin') {
                showToast('No podés quitarte el rol de administrador.');
                return;
            }
            try {
                await callSecureFunction('setUserRole', { uid: userId, role });
                cancelUserEdit();
                await renderUserList();
                showToast('Rol actualizado. El usuario debe volver a iniciar sesión para renovar sus permisos.');
            } catch (error) {
                console.error('No se pudo actualizar el rol seguro:', error);
                showToast(error.message || 'No se pudo actualizar el rol.');
            }
        }

        async function deactivateUser(userId, nick) {
            if (!requireAdmin()) return;
            if (userId === firebase.auth().currentUser?.uid) {
                showToast('No podés desactivar tu propio usuario.');
                return;
            }
            if (!confirm(`¿Desactivar el usuario ${nick}? No podrá ingresar al sistema.`)) return;
            await db.collection('users').doc(userId).update({ active: false, deactivatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            await renderUserList();
            showToast('Usuario desactivado.');
        }

        async function reactivateUser(userId, nick) {
            if (!requireAdmin()) return;
            await db.collection('users').doc(userId).update({ active: true, reactivatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            await renderUserList();
            showToast(`${nick} puede volver a ingresar al sistema.`);
        }

        /* CLOCK WIDGET */
        function startSystemClock() {
            function tick() {
                const now = new Date();
                document.getElementById('clockTime').textContent = now.toLocaleTimeString('es-AR');
                document.getElementById('clockDate').textContent = now.toLocaleDateString('es-AR', { day: '2-digit', month: 'short', year: 'numeric' });
            }
            tick();
            if (systemClockTimer) clearInterval(systemClockTimer);
            systemClockTimer = setInterval(tick, 1000);
        }

        /* NAVIGATION & TAB SWITCHING */
        function switchTab(tabId) {
            if (tabId === 'suppliers' && !requireAdmin()) return;
            const tabs = ['dashboard', 'pos', 'inventory-acc', 'inventory-phones', 'sales-history', 'canje-calculator', 'categories', 'clients', 'suppliers'];
            
            tabs.forEach(t => {
                const navBtn = document.getElementById(`nav-${t}`);
                const viewSec = document.getElementById(`view-${t}`);
                if (navBtn) navBtn.classList.remove('active');
                document.querySelectorAll(`[data-tab-nav="${t}"]`).forEach(button => button.classList.remove('active'));
                if (viewSec) viewSec.classList.add('hidden');
            });

            const activeBtn = document.getElementById(`nav-${tabId}`);
            const activeSec = document.getElementById(`view-${tabId}`);
            
            if (activeBtn) activeBtn.classList.add('active');
            document.querySelectorAll(`[data-tab-nav="${tabId}"]`).forEach(button => button.classList.add('active'));
            if (activeSec) activeSec.classList.remove('hidden');

            // Update Header Title
            const titles = {
                'dashboard': '<i class="fa-solid fa-chart-pie text-brand-600"></i> Dashboard General',
                'pos': '<i class="fa-solid fa-cash-register text-emerald-600"></i> Punto de Venta (POS)',
                'inventory-acc': '<i class="fa-solid fa-boxes-stacked text-brand-accent"></i> Inventario Accesorios & Tech',
                'inventory-phones': '<i class="fa-solid fa-mobile-screen-button text-purple-600"></i> Stock de Celulares (Nuevos/Usados)',
                'sales-history': '<i class="fa-solid fa-receipt text-slate-600"></i> Historial de Ventas',
                'canje-calculator': '<i class="fa-solid fa-arrows-rotate text-emerald-600"></i> Cotizador Plan Canje',
                'suppliers': '<i class="fa-solid fa-truck-field text-amber-600"></i> Proveedores',
            };
            document.getElementById('pageTitle').innerHTML = titles[tabId] || 'BE STORE System';

            if (tabId === 'dashboard') {
                renderDashboard();
                refreshSalesSummary();
                refreshSecureRegisters().catch(error => console.error('No se pudo actualizar el estado de las cajas:', error));
                refreshCustomerDebts();
                refreshReturnCredits();
                refreshStockManagement();
            } else if (tabId === 'pos') {
                renderPOSItemsGrid();
            } else if (tabId === 'inventory-acc') {
                refreshStockManagement();
            } else if (tabId === 'categories') {
                renderCategoriesPage();
            } else if (tabId === 'clients') {
                renderClients();
            } else if (tabId === 'suppliers') {
                renderSuppliers();
                refreshSupplierPayments();
                refreshSecureRegisters().catch(error => {
                    console.error('No se pudo actualizar el estado de las cajas:', error);
                    showToast(error.message || 'No se pudo consultar el estado de las cajas.');
                });
            }
        }

        /* DASHBOARD RENDERING */
        function customerDebtPendingKey() {
            const user = firebase.auth().currentUser;
            if (!user) throw new Error('La sesión venció. Inicia sesión nuevamente.');
            return `bestore_customer_debt_payment_${user.uid}`;
        }

        function debtMoney(cents) {
            return `$${(cents / 100).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
        }

        async function refreshCustomerDebts() {
            const status = document.getElementById('customerDebtsStatus');
            const list = document.getElementById('customerDebtsList');
            if (!status || !list) return;
            const request = ++customerDebtsRequest;
            try {
                const pending = localStorage.getItem(customerDebtPendingKey());
                document.getElementById('retryCustomerDebtPayment').classList.toggle('hidden', !pending);
                const debts = await callSecureFunction('listCustomerDebts');
                if (request !== customerDebtsRequest) return;
                if (!Array.isArray(debts) || debts.some(debt => !/^[a-f0-9-]{36}$/i.test(debt.ticketId || '') ||
                    !Number.isSafeInteger(debt.balanceCents) || !Number.isSafeInteger(debt.totalCents) ||
                    !Number.isSafeInteger(debt.paidCents) || !Array.isArray(debt.items) || !Array.isArray(debt.payments))) {
                    throw new Error('El backend devolvió una lista de deudas inválida.');
                }
                const open = debts.filter(debt => !debt.locked || debt.balanceCents > 0);
                const total = open.reduce((sum, debt) => sum + debt.balanceCents, 0);
                if (!Number.isSafeInteger(total)) throw new Error('El total de deudas supera el límite permitido.');
                status.textContent = `${open.length} deuda(s) pendiente(s): ${debtMoney(total)}.${pending ? ' Hay un cobro pendiente de confirmación; reinténtalo antes de registrar otro.' : ''}`;
                const plans = Object.entries(CARD_PLANS).map(([id, plan]) => `<option value="${id}">${escapeSupplierHtml(plan.label)}</option>`).join('');
                list.innerHTML = debts.map(debt => {
                    const lines = debt.items.map(item => `${item.quantity} × ${escapeSupplierHtml(item.name)}`).join(', ');
                    const payments = debt.payments.map(entry => {
                        const date = new Date(entry.date);
                        const when = Number.isFinite(date.getTime()) ? date.toLocaleString('es-AR') : 'Fecha inválida';
                        const payment = entry.payment;
                        const parts = [
                            payment.cashCents ? `Efectivo ${debtMoney(payment.cashCents)}` : '',
                            payment.transferCents ? `Transferencia ${debtMoney(payment.transferCents)}` : '',
                            payment.cardBaseCents ? `Tarjeta ${debtMoney(payment.cardTotalCents)} (${escapeSupplierHtml(payment.cardPlan)})` : ''
                        ].filter(Boolean).join(' · ');
                        return `<li>${escapeSupplierHtml(when)}: ${parts}</li>`;
                    }).join('');
                    return `<div class="border border-slate-200 rounded-xl p-3 space-y-2 text-xs">
                        <div class="flex flex-wrap justify-between gap-2"><strong>${escapeSupplierHtml(debt.customerName)} · Ticket #${debt.ticketNumber}</strong>
                            <strong class="text-amber-700">${debt.balanceCents || !debt.locked ? `Saldo ${debtMoney(debt.balanceCents)}` : 'Cancelada'}</strong></div>
                        <p>${lines}</p><p>Total base: ${debtMoney(debt.totalCents)} · Pagado: ${debtMoney(debt.paidCents)} · ${debt.locked ? 'Precio fijo' : 'Precio actualizable'}</p>
                        <p>Fecha de venta: ${debt.createdAt ? escapeSupplierHtml(new Date(debt.createdAt).toLocaleString('es-AR')) : 'No disponible'}</p>
                        <ul class="text-slate-500 space-y-1">${payments || '<li>Sin pagos registrados.</li>'}</ul>
                        ${debt.balanceCents > 0 ? `<form onsubmit="submitCustomerDebtPayment(event, '${debt.ticketId}', ${debt.totalCents})" class="flex flex-wrap gap-2 items-center">
                            <input name="amount" type="number" min="0.01" step="0.01" max="${debt.balanceCents / 100}" required placeholder="Importe base" aria-label="Importe del cobro" oninput="updateDebtCardPreview(this.form)" class="p-2 border rounded-lg">
                            <select name="medium" aria-label="Medio de pago" onchange="updateDebtCardPreview(this.form)" class="p-2 border rounded-lg"><option value="cash">Efectivo</option><option value="transfer">Transferencia</option><option value="card">Tarjeta</option></select>
                            <select name="plan" aria-label="Plan de tarjeta" onchange="updateDebtCardPreview(this.form)" class="hidden p-2 border rounded-lg">${plans}</select>
                            <button class="bg-emerald-600 text-white font-bold px-3 py-2 rounded-lg" ${pending ? 'disabled' : ''}>Registrar cobro</button>
                            <p data-card-preview class="w-full text-[10px] text-slate-500" aria-live="polite"></p>
                        </form>` : ''}
                    </div>`;
                }).join('');
            } catch (error) {
                if (request !== customerDebtsRequest) return;
                console.error('No se pudieron consultar las deudas:', error);
                status.textContent = error.message || 'No se pudieron consultar las deudas.';
                list.innerHTML = '';
            }
        }

        function updateDebtCardPreview(form) {
            const card = form.elements.medium.value === 'card';
            form.elements.plan.classList.toggle('hidden', !card);
            const preview = form.querySelector('[data-card-preview]');
            const amount = Number(form.elements.amount.value);
            if (!card || !Number.isFinite(amount) || amount <= 0) {
                preview.textContent = '';
                return;
            }
            const charges = calculateCardCharges(amount, form.elements.plan.value);
            preview.textContent = `Total a cobrar en tarjeta: $${(amount + charges.total).toLocaleString('es-AR')}. El saldo se reduce por el importe base.`;
        }

        function returnPendingKey() {
            const user = firebase.auth().currentUser;
            if (!user) throw new Error('La sesión venció. Inicia sesión nuevamente.');
            return `bestore_return_operation_${user.uid}`;
        }

        async function openReturnEntry(saleId) {
            if (!requireAdmin()) return;
            const sale = SALES.find(entry => entry.id === saleId);
            if (!sale?.backendTicketId) return;
            const panel = document.getElementById('returnEntryPanel');
            try {
                if (localStorage.getItem(returnPendingKey())) throw new Error('Hay una operación de devolución pendiente. Reinténtala desde el dashboard.');
                const result = await callSecureFunction('getReturnableSale', { ticketId: sale.backendTicketId });
                if (!result || !Array.isArray(result.items)) throw new Error('El backend devolvió una venta inválida.');
                if (!result.items.length) throw new Error('La venta no tiene accesorios disponibles para devolver.');
                returnEntrySale = result;
                const knownName = result.customerName && result.customerName.toLowerCase() !== 'consumidor final' ? result.customerName : '';
                panel.innerHTML = `<form onsubmit="submitReturnEntry(event)" class="space-y-2">
                    <h4 class="font-bold">Registrar devolución · Ticket #${result.ticketNumber}</h4>
                    <p>Selecciona cantidades y el destino de cada artículo. Los celulares no se pueden devolver.</p>
                    <input name="customer" required maxlength="120" value="${escapeSupplierHtml(knownName)}" placeholder="Nombre del cliente" aria-label="Nombre del cliente" class="p-2 border rounded-lg">
                    <input name="reason" required maxlength="500" placeholder="Motivo de devolución" aria-label="Motivo de devolución" class="p-2 border rounded-lg">
                    <div class="space-y-2">${result.items.map((item, index) => `<div class="flex flex-wrap gap-2 items-center">
                        <span>${escapeSupplierHtml(item.name)} · ${debtMoney(item.unitPriceCents)} · disponibles ${item.available}</span>
                        <input data-return-quantity="${index}" type="number" min="0" max="${item.available}" step="1" value="0" aria-label="Cantidad a devolver" class="w-20 p-2 border rounded-lg">
                        <label>Destino
                            <select data-return-destination="${index}" class="p-2 border rounded-lg">
                                <option value="other">No reponer</option>
                                <option value="restock">Reponer en stock</option>
                                <option value="defective">Apartar como fallado</option>
                            </select>
                        </label>
                    </div>`).join('')}</div>
                    <button class="bg-emerald-600 text-white font-bold px-3 py-2 rounded-lg">Registrar saldo a favor</button>
                    <button type="button" onclick="closeReturnEntry()" class="p-2">Cancelar</button>
                </form>`;
                panel.classList.remove('hidden');
                panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } catch (error) {
                console.error('No se pudo consultar la venta para devolución:', error);
                showToast(error.message || 'No se pudo consultar la venta.');
            }
        }

        function closeReturnEntry() {
            returnEntrySale = null;
            document.getElementById('returnEntryPanel').classList.add('hidden');
        }

        async function submitReturnEntry(event) {
            event.preventDefault();
            if (!returnEntrySale || returnOperationInProgress) return;
            const form = event.currentTarget;
            try {
                const items = returnEntrySale.items.map((item, index) => {
                    const destination = form.querySelector(`[data-return-destination="${index}"]`).value;
                    return {
                        id: item.id, quantity: Number(form.querySelector(`[data-return-quantity="${index}"]`).value),
                        restock: destination === 'restock', ...(destination === 'defective' ? { defective: true } : {})
                    };
                }).filter(item => item.quantity > 0);
                if (!items.length || items.some(item => !Number.isSafeInteger(item.quantity))) throw new Error('Indica cantidades válidas para devolver.');
                await queueReturnOperation(items.some(item => item.defective) ? 'createReturnCreditWithDefectiveStock' : 'createReturnCredit', {
                    operationId: createOperationId(), ticketId: returnEntrySale.ticketId, items,
                    customerName: form.elements.customer.value.trim(), reason: form.elements.reason.value.trim()
                });
            } catch (error) {
                console.error('No se pudo preparar la devolución:', error);
                showToast(error.message || 'No se pudo preparar la devolución.');
            }
        }

        async function refreshReturnCredits() {
            const status = document.getElementById('returnCreditsStatus');
            const list = document.getElementById('returnCreditsList');
            if (!status || !list) return;
            const request = ++returnCreditsRequest;
            try {
                const pending = localStorage.getItem(returnPendingKey());
                document.getElementById('retryReturnOperation').classList.toggle('hidden', !pending || !isAdmin());
                const credits = await callSecureFunction('listReturnCredits');
                if (request !== returnCreditsRequest) return;
                if (!Array.isArray(credits) || credits.some(credit => !/^[a-f0-9-]{36}$/i.test(credit.creditId || '') ||
                    !Number.isSafeInteger(credit.balanceCents) || credit.balanceCents < 0 ||
                    !Array.isArray(credit.items) || !Array.isArray(credit.history) || !Number.isFinite(Date.parse(credit.createdAt)) ||
                    !Number.isSafeInteger(credit.alertPeriods) || credit.alertPeriods < 0)) {
                    throw new Error('El backend devolvió una lista de devoluciones inválida.');
                }
                const open = credits.filter(credit => credit.balanceCents > 0);
                const alerted = open.filter(credit => credit.alertPeriods > 0);
                status.textContent = `${open.length} pendiente(s); ${alerted.length} con alerta de 48 horas.${pending ? ' Hay una operación pendiente de confirmación.' : ''}`;
                credits.sort((a, b) => Date.parse(b.createdAt) - Date.parse(a.createdAt));
                list.innerHTML = credits.map(credit => {
                    const cycles = credit.alertPeriods;
                    const alert = credit.balanceCents > 0 && cycles ? `<strong class="text-red-700">Alerta: ${cycles} período(s) de 48 h sin resolver</strong>` : '';
                    const history = credit.history.map(entry => `<li>${escapeSupplierHtml(new Date(entry.date).toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' }))}: ${
                        entry.items.length ? `Cambio ${entry.items.map(item => `${item.quantity} × ${escapeSupplierHtml(item.name)}`).join(', ')} (${debtMoney(entry.valueCents)})` : ''}${
                        entry.refundCents ? ` · Reintegro ${debtMoney(entry.refundCents)} (${entry.refundMedium === 'cash' ? 'efectivo' : 'transferencia'})` : ''}${
                        entry.payment.cashCents + entry.payment.transferCents + entry.payment.cardBaseCents ? ` · Diferencia cobrada: ${debtMoney(entry.payment.cashCents + entry.payment.transferCents + entry.payment.cardTotalCents)}` : ''}</li>`).join('');
                    return `<div class="border rounded-xl p-3 text-xs space-y-2">
                        <div class="flex flex-wrap justify-between gap-2"><strong>${escapeSupplierHtml(credit.customerName)} · Ticket #${credit.ticketNumber}</strong>
                        <strong>${credit.balanceCents ? `Saldo a favor ${debtMoney(credit.balanceCents)}` : 'Resuelta'}</strong></div>
                        <p>Devolución: ${escapeSupplierHtml(new Date(credit.createdAt).toLocaleString('es-AR', { timeZone: 'America/Argentina/Buenos_Aires' }))} · Motivo: ${escapeSupplierHtml(credit.reason)}</p>
                        <p>${credit.items.map(item => `${item.quantity} × ${escapeSupplierHtml(item.name)}`).join(', ')}</p>
                        ${alert}<ul class="text-slate-500 space-y-1">${history}</ul>
                        ${isAdmin() && credit.balanceCents > 0 ? `<button type="button" onclick="openReturnResolution('${credit.creditId}')" class="bg-emerald-600 text-white font-bold px-3 py-2 rounded-lg" ${pending ? 'disabled' : ''}>Gestionar saldo</button>` : ''}
                    </div>`;
                }).join('');
                returnCredits = credits;
            } catch (error) {
                if (request !== returnCreditsRequest) return;
                console.error('No se pudieron consultar las devoluciones:', error);
                const code = String(error.code || '').replace(/^functions\//, '');
                status.textContent = ['internal', 'not-found', 'unavailable'].includes(code) && (!error.message || /^(internal|not found|unavailable)$/i.test(error.message.trim()))
                    ? 'No se pudieron consultar las devoluciones. Verifica la conexión y que la función esté publicada.'
                    : error.message || 'No se pudieron consultar las devoluciones.';
                list.innerHTML = '';
            }
        }

        let returnCredits = [];
        async function openReturnResolution(creditId) {
            if (!requireAdmin()) return;
            try {
                if (localStorage.getItem(returnPendingKey())) throw new Error('Hay una operación pendiente. Reinténtala primero.');
                const credit = returnCredits.find(entry => entry.creditId === creditId);
                if (!credit || credit.balanceCents <= 0) throw new Error('Actualiza la lista de devoluciones.');
                const inventory = (await callSecureFunction('listInventory')).filter(item => item.active && item.stock > 0);
                returnResolution = { credit, inventory };
                const panel = document.getElementById('returnResolutionPanel');
                const plans = Object.entries(CARD_PLANS).map(([id, plan]) => `<option value="${id}">${escapeSupplierHtml(plan.label)}</option>`).join('');
                panel.innerHTML = `<form onsubmit="submitReturnResolution(event)" oninput="updateReturnResolutionPreview(this)" class="space-y-2 text-xs">
                    <h4 class="font-bold">Gestionar saldo de ${escapeSupplierHtml(credit.customerName)}: ${debtMoney(credit.balanceCents)}</h4>
                    <p>Selecciona productos o deja las cantidades en cero para devolver el dinero. El mismo accesorio se cambia al precio de devolución.</p>
                    <div class="max-h-60 overflow-y-auto space-y-1">${inventory.map((item, index) => `<label class="flex items-center gap-2">
                        <input data-exchange-quantity="${index}" type="number" min="0" max="${item.stock}" step="1" value="0" class="w-20 p-2 border rounded-lg">
                        ${escapeSupplierHtml(item.name)} · ${debtMoney(item.priceCents)} · stock ${item.stock}
                    </label>`).join('') || 'No hay productos disponibles.'}</div>
                    <p data-return-preview class="font-bold"></p>
                    <label>Si queda saldo: <select name="remainder" class="p-2 border rounded-lg"><option value="keep">Mantener saldo a favor</option><option value="cash">Devolver en efectivo</option><option value="transfer">Devolver por transferencia</option></select></label>
                    <p>Si hay diferencia a cobrar, ingresa los importes base:</p>
                    <input name="cash" type="number" min="0" step="0.01" value="0" aria-label="Diferencia en efectivo" class="w-36 p-2 border rounded-lg">
                    <input name="transfer" type="number" min="0" step="0.01" value="0" aria-label="Diferencia por transferencia" class="w-36 p-2 border rounded-lg">
                    <input name="card" type="number" min="0" step="0.01" value="0" aria-label="Diferencia base en tarjeta" class="w-36 p-2 border rounded-lg">
                    <select name="plan" class="p-2 border rounded-lg" aria-label="Plan de tarjeta">${plans}</select>
                    <button class="bg-emerald-600 text-white font-bold px-3 py-2 rounded-lg">Confirmar gestión</button>
                    <button type="button" onclick="closeReturnResolution()" class="p-2">Cancelar</button>
                </form>`;
                panel.classList.remove('hidden');
                updateReturnResolutionPreview(panel.querySelector('form'));
                panel.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } catch (error) {
                console.error('No se pudo preparar el cambio:', error);
                showToast(error.message || 'No se pudo preparar el cambio.');
            }
        }

        function closeReturnResolution() {
            returnResolution = null;
            document.getElementById('returnResolutionPanel').classList.add('hidden');
        }

        function selectedReturnItems(form) {
            return returnResolution.inventory.map((item, index) => ({
                id: item.id, quantity: Number(form.querySelector(`[data-exchange-quantity="${index}"]`).value),
                expectedPriceCents: item.priceCents
            })).filter(item => item.quantity > 0);
        }

        function updateReturnResolutionPreview(form) {
            if (!returnResolution) return;
            const items = selectedReturnItems(form);
            const value = items.reduce((sum, item) => {
                const original = returnResolution.credit.items.find(line => line.id === item.id);
                const same = original ? Math.min(item.quantity, original.quantity - original.exchangedQuantity) : 0;
                return sum + same * (original?.unitPriceCents || 0) + (item.quantity - same) * item.expectedPriceCents;
            }, 0);
            const balance = returnResolution.credit.balanceCents;
            const card = Number(form.elements.card.value) || 0;
            const cardTotal = card > 0 ? card + calculateCardCharges(card, form.elements.plan.value).total : 0;
            form.querySelector('[data-return-preview]').textContent = `Valor del cambio: ${debtMoney(value)} · Diferencia base: ${debtMoney(Math.max(0, value - balance))} · Saldo restante: ${debtMoney(Math.max(0, balance - value))}${card ? ` · Tarjeta a cobrar: $${cardTotal.toLocaleString('es-AR')}` : ''}`;
        }

        async function submitReturnResolution(event) {
            event.preventDefault();
            if (!returnResolution || returnOperationInProgress) return;
            try {
                const form = event.currentTarget;
                const items = selectedReturnItems(form);
                if (items.some(item => !Number.isSafeInteger(item.quantity))) throw new Error('Indica cantidades válidas.');
                const amounts = ['cash', 'transfer', 'card'].map(key => {
                    const amount = Number(form.elements[key].value);
                    const cents = Math.round(amount * 100);
                    if (!Number.isFinite(amount) || amount < 0 || !Number.isSafeInteger(cents)) throw new Error('Ingresa pagos válidos.');
                    return cents;
                });
                await queueReturnOperation('resolveReturnCredit', {
                    operationId: createOperationId(), creditId: returnResolution.credit.creditId,
                    expectedBalanceCents: returnResolution.credit.balanceCents, items, remainder: form.elements.remainder.value,
                    payment: { cashCents: amounts[0], transferCents: amounts[1], cardBaseCents: amounts[2],
                        ...(amounts[2] ? { cardPlan: form.elements.plan.value } : {}) }
                });
            } catch (error) {
                console.error('No se pudo preparar la gestión:', error);
                showToast(error.message || 'No se pudo preparar la gestión.');
            }
        }

        async function queueReturnOperation(name, payload) {
            const key = returnPendingKey();
            if (localStorage.getItem(key)) throw new Error('Hay una operación pendiente. Reinténtala primero.');
            localStorage.setItem(key, JSON.stringify({ name, payload }));
            await retryReturnOperation();
        }

        async function retryReturnOperation() {
            if (!requireAdmin() || returnOperationInProgress) return;
            returnOperationInProgress = true;
            try {
                const key = returnPendingKey();
                const pending = JSON.parse(localStorage.getItem(key));
                if (!pending || !['createReturnCredit', 'createReturnCreditWithDefectiveStock', 'resolveReturnCredit'].includes(pending.name) ||
                    !/^[a-f0-9-]{36}$/i.test(pending.payload?.operationId || '')) throw new Error('La operación pendiente es inválida. Contacta a un administrador.');
                await callSecureFunction(pending.name, pending.payload);
                localStorage.removeItem(key);
                closeReturnEntry();
                closeReturnResolution();
                showToast('Devolución gestionada correctamente.');
                try {
                    await Promise.all([refreshSecureRegisters(), refreshSecureInventory()]);
                } catch (error) {
                    console.error('No se pudo actualizar caja o inventario:', error);
                    showToast('Operación registrada; no se pudo actualizar la caja o el inventario visible.');
                }
                renderSalesTable();
                renderDashboard();
                renderAccTable();
                renderPhonesTable();
                renderPOSItemsGrid();
                refreshSalesSummary();
            } catch (error) {
                console.error('No se pudo confirmar la operación de devolución:', error);
                const code = String(error.code || '').replace(/^functions\//, '');
                if (['failed-precondition', 'invalid-argument', 'not-found'].includes(code)) {
                    localStorage.removeItem(returnPendingKey());
                    closeReturnResolution();
                }
                showToast(error.message || 'No se confirmó la operación. Reinténtala desde el dashboard.');
            } finally {
                returnOperationInProgress = false;
                await refreshReturnCredits();
            }
        }

        async function submitCustomerDebtPayment(event, ticketId, expectedTotalCents) {
            event.preventDefault();
            if (customerDebtPaymentInProgress) return;
            try {
                const key = customerDebtPendingKey();
                if (localStorage.getItem(key)) throw new Error('Hay un cobro pendiente de confirmación. Reinténtalo primero.');
                const form = event.currentTarget;
                const amount = Number(form.elements.amount.value);
                const cents = Math.round(amount * 100);
                if (!Number.isFinite(amount) || !Number.isSafeInteger(cents) || cents <= 0) throw new Error('Ingresa un importe válido.');
                const medium = form.elements.medium.value;
                if (!['cash', 'transfer', 'card'].includes(medium)) throw new Error('Selecciona un medio de pago válido.');
                const payment = {
                    cashCents: medium === 'cash' ? cents : 0,
                    transferCents: medium === 'transfer' ? cents : 0,
                    cardBaseCents: medium === 'card' ? cents : 0,
                    ...(medium === 'card' ? { cardPlan: form.elements.plan.value } : {})
                };
                const pending = { operationId: createOperationId(), ticketId, expectedTotalCents, payment };
                localStorage.setItem(key, JSON.stringify(pending));
                await retryCustomerDebtPayment();
            } catch (error) {
                console.error('No se pudo preparar el cobro:', error);
                showToast(error.message || 'No se pudo preparar el cobro.');
            }
        }

        async function retryCustomerDebtPayment() {
            if (customerDebtPaymentInProgress) return;
            customerDebtPaymentInProgress = true;
            try {
                const key = customerDebtPendingKey();
                const stored = localStorage.getItem(key);
                if (!stored) throw new Error('No hay un cobro pendiente para reintentar.');
                const pending = JSON.parse(stored);
                if (!pending || !/^[a-f0-9-]{36}$/i.test(pending.operationId || '') ||
                    !/^[a-f0-9-]{36}$/i.test(pending.ticketId || '') || !Number.isSafeInteger(pending.expectedTotalCents) ||
                    !pending.payment || !['cashCents', 'transferCents', 'cardBaseCents'].every(key => Number.isSafeInteger(pending.payment[key]) && pending.payment[key] >= 0)) {
                    throw new Error('El cobro pendiente local es inválido. Contacta a un administrador.');
                }
                await callSecureFunction('recordCustomerDebtPayment', pending);
                localStorage.removeItem(key);
                showToast('Cobro registrado en la caja correspondiente.');
                try {
                    await refreshSecureRegisters();
                } catch (error) {
                    console.error('El cobro se registró, pero no se pudo actualizar la caja:', error);
                    showToast('Cobro registrado; no se pudo actualizar el saldo visible de la caja.');
                }
            } catch (error) {
                console.error('No se pudo confirmar el cobro:', error);
                const code = String(error.code || '').replace(/^functions\//, '');
                if (['failed-precondition', 'invalid-argument', 'not-found'].includes(code)) {
                    localStorage.removeItem(customerDebtPendingKey());
                }
                showToast(error.message || 'No se confirmó el cobro. Reinténtalo antes de registrar otro.');
            } finally {
                customerDebtPaymentInProgress = false;
                await refreshCustomerDebts();
            }
        }

        function renderDashboard() {
            let inStockPhones = PHONES.filter(p => p.status === 'En Stock');
            const featuredPhones = inStockPhones
                .map((phone, index) => ({ phone, index }))
                .sort((first, second) => (Number(second.phone.price) || 0) - (Number(first.phone.price) || 0) || first.index - second.index)
                .slice(0, 2)
                .map(({ phone }) => {
                    const model = String(phone.model || '').trim();
                    const name = phone.brand === 'Apple' && /^iPhone\b/i.test(model)
                        ? model : `${phone.brand || ''} ${model}`.trim();
                    return `${name}${phone.storage ? ` ${phone.storage}` : ''}`.trim();
                });
            let lowStockAcc = PRODUCTS.filter(p => p.stock > 0 && p.stock <= p.minStock);

            document.getElementById('dashPhoneAvailableNames').textContent = featuredPhones.length
                ? featuredPhones.join('\n')
                : 'No hay celulares disponibles.';
            document.getElementById('dashPhoneAvailableNames').classList.toggle('whitespace-pre-line', featuredPhones.length > 1);

            renderCashRegister();

            // Badges
            const badgeLow = document.getElementById('badgeLowStock');
            if (lowStockAcc.length > 0) {
                badgeLow.textContent = lowStockAcc.length;
                badgeLow.classList.remove('hidden');
            } else {
                badgeLow.classList.add('hidden');
            }
            document.getElementById('badgePhonesCount').textContent = inStockPhones.length;

            // Render Low Stock List
            const lowStockContainer = document.getElementById('dashLowStockList');
            if (lowStockAcc.length === 0) {
                lowStockContainer.innerHTML = `<p class="text-xs text-slate-400 py-4 text-center">No hay productos en nivel crítico de stock.</p>`;
            } else {
                lowStockContainer.innerHTML = lowStockAcc.map(item => `
                    <div class="bg-amber-50/70 p-2.5 rounded-xl border border-amber-200 flex items-center justify-between">
                        <div class="min-w-0 flex-1 pr-2">
                            <h4 class="text-xs font-bold text-slate-800 truncate">${item.title}</h4>
                            <span class="text-[10px] text-amber-800 font-semibold">Quedan ${item.stock} un. (Mín: ${item.minStock})</span>
                        </div>
                        ${isAdmin() ? `<button onclick="quickAddStock('${item.id}', 5)" class="bg-amber-600 hover:bg-amber-700 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shrink-0">
                            +5 Stock
                        </button>` : ''}
                    </div>
                `).join('');
            }

            renderDashboardRecentSales();
        }

        async function refreshSalesSummary() {
            const request = ++salesSummaryRequest;
            const countToday = document.getElementById('dashSalesToday');
            const revenueToday = document.getElementById('dashRevenueToday');
            const countTotal = document.getElementById('dashSalesTotal');
            const revenueTotal = document.getElementById('dashRevenueTotal');
            countToday.textContent = '—';
            countTotal.textContent = '—';
            revenueToday.textContent = 'Consultando ventas…';
            revenueTotal.textContent = 'Consultando ventas…';
            try {
                const summary = await callSecureFunction('getSalesSummary');
                if (request !== salesSummaryRequest) return;
                if (!summary || ['todayCount', 'todayCents', 'totalCount', 'netCents']
                    .some(key => !Number.isSafeInteger(summary[key]) || summary[key] < 0)) {
                    throw new Error('El backend devolvió un resumen de ventas inválido.');
                }
                countToday.textContent = `${summary.todayCount.toLocaleString('es-AR')} oper.`;
                revenueToday.textContent = `$${(summary.todayCents / 100).toLocaleString('es-AR')} facturado`;
                countTotal.textContent = `${summary.totalCount.toLocaleString('es-AR')} oper.`;
                revenueTotal.textContent = `$${(summary.netCents / 100).toLocaleString('es-AR')} neto, menos devoluciones`;
            } catch (error) {
                if (request !== salesSummaryRequest) return;
                console.error('No se pudo consultar el resumen de ventas:', error);
                revenueToday.textContent = 'No se pudieron consultar las ventas.';
                revenueTotal.textContent = 'No se pudieron consultar las ventas. Usa Actualizar para reintentar.';
            }
        }

        function getTicketNumber(sale) {
            if (Number.isSafeInteger(sale.ticketNumber) && sale.ticketNumber > 0) {
                return String(sale.ticketNumber).padStart(4, '0');
            }
            return null;
        }

        function getTicketLabel(sale) {
            const number = getTicketNumber(sale);
            if (number) return `Ticket-BS-${number}`;
            return sale.status === 'Pendiente de emisión' ? 'Venta pendiente' : 'Ticket sin numerar';
        }

        async function assignMissingTicketNumbers() {
            const unnumbered = SALES.filter(sale => sale.status !== 'Pendiente de emisión' && !getTicketNumber(sale)).reverse();
            for (let offset = 0; offset < unnumbered.length; offset += 50) {
                const batch = unnumbered.slice(offset, offset + 50);
                const result = await callSecureFunction('assignLegacyTicketNumbers', { saleIds: batch.map(sale => sale.id) });
                if (!result || !Array.isArray(result.numbers) || result.numbers.length !== batch.length ||
                    result.numbers.some(entry => !entry || !Number.isSafeInteger(entry.ticketNumber) || entry.ticketNumber <= 0) ||
                    new Set(result.numbers.map(entry => entry.saleId)).size !== batch.length ||
                    new Set(result.numbers.map(entry => entry.ticketNumber)).size !== batch.length ||
                    batch.some(sale => !result.numbers.some(entry => entry.saleId === sale.id))) {
                    throw new Error('El backend devolvió una numeración de tickets inválida.');
                }
                batch.forEach(sale => {
                    sale.ticketNumber = result.numbers.find(entry => entry.saleId === sale.id).ticketNumber;
                });
            }
            if (unnumbered.length) localStorage.setItem('bestore_internal_sales', JSON.stringify(SALES));
        }

        function getSaleCustomerName(sale) {
            const name = typeof sale.customerName === 'string' ? sale.customerName.trim() : '';
            return !name || name === 'Cliente Mostrador' ? 'Consumidor Final' : name;
        }

        function getSaleSellerName(sale) {
            const name = typeof sale.sellerName === 'string' ? sale.sellerName.trim() : '';
            return (name && name !== 'No registrado' ? name : receiptSellerNames.get(sale.backendTicketId)) || 'No registrado';
        }

        async function recoverReceiptSeller(sale) {
            const ticketId = sale.backendTicketId;
            if (!ticketId || sale.status !== 'Confirmada' || getSaleSellerName(sale) !== 'No registrado') return;
            if (!receiptSellerRequests.has(ticketId)) {
                receiptSellerRequests.set(ticketId, callSecureFunction('getSaleSeller', { ticketId }));
            }
            const request = receiptSellerRequests.get(ticketId);
            try {
                const result = await request;
                if (receiptSellerRequests.get(ticketId) !== request) return;
                if (typeof result?.sellerName !== 'string' || !result.sellerName.trim()) {
                    throw new Error('El backend devolvió un vendedor inválido.');
                }
                receiptSellerNames.set(ticketId, result.sellerName.trim());
                if (lastCreatedSale === sale && !document.getElementById('receiptModal').classList.contains('hidden')) {
                    renderReceiptCustomerInfo(sale);
                }
            } catch (error) {
                if (receiptSellerRequests.get(ticketId) !== request) return;
                console.error('No se pudo consultar el vendedor del comprobante:', error);
                if (lastCreatedSale === sale) showToast(error.message || 'No se pudo consultar el vendedor del comprobante.');
            } finally {
                if (receiptSellerRequests.get(ticketId) === request) receiptSellerRequests.delete(ticketId);
            }
        }

        function escapeReceiptText(value) {
            return String(value).replace(/[&<>"']/g, character => ({
                '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
            })[character]);
        }

        function renderDashboardRecentSales() {
            const container = document.getElementById('dashRecentSalesList');
            const recentSales = SALES.slice(0, 6);
            container.innerHTML = recentSales.map(sale => `
                <button onclick="reprintReceipt('${sale.id}')" class="w-full rounded-lg border border-slate-200 bg-slate-50 p-3 text-left hover:border-brand-400 hover:bg-white transition">
                    <span class="flex items-center justify-between gap-3"><strong class="min-w-0 break-all text-xs text-slate-900">${getTicketLabel(sale)}</strong><strong class="text-xs font-mono-num ${sale.status === 'Anulada' ? 'text-red-600 line-through' : 'text-emerald-600'}">$${sale.total.toLocaleString('es-AR')}</strong></span>
                    <span class="mt-1 block truncate text-[11px] text-slate-600">${getSaleCustomerName(sale)} · ${sale.items.map(item => `${item.quantity}x ${item.title}`).join(', ')}</span>
                    <span class="mt-1 block text-[10px] text-slate-400">${sale.date}${sale.status === 'Anulada' ? ' · Anulada' : ''}</span>
                </button>
            `).join('') || '<p class="py-12 text-center text-xs text-slate-400">Aún no hay ventas registradas.</p>';
        }

        function normalizeCommercialData() {
            PRODUCTS.forEach(product => {
                if (!product.currency) product.currency = 'ARS';
                if (product.currency === 'USD' && product.priceUsd !== null && product.priceUsd !== undefined && dailyDollarRate > 0) {
                    product.price = Math.round(Number(product.priceUsd) * dailyDollarRate);
                }
                product.cashPrice = product.price;
            });
            PHONES.forEach(phone => {
                if (!phone.currency) phone.currency = 'ARS';
                if (phone.currency === 'USD' && phone.priceUsd !== null && phone.priceUsd !== undefined && dailyDollarRate > 0) phone.price = Math.round(phone.priceUsd * dailyDollarRate);
            });
        }

        function formatOptionalMoney(value) {
            const amount = Number(value);
            return value === null || value === undefined || !Number.isFinite(amount)
                ? '—'
                : amount.toLocaleString('es-AR');
        }

        function updatePOSCardPlanOptions() {
            const select = document.getElementById('cardPlanSelect');
            const currentPlanId = select.value;
            select.innerHTML = Object.entries(CARD_PLANS).map(([id, plan]) => {
                const totalCost = plan.provider === 'mp'
                    ? (plan.rate + MERCADO_PAGO_BASE_COMMISSION_RATE) * (1 + MERCADO_PAGO_VAT_RATE)
                    : plan.rate;
                return `<option value="${id}">${plan.label} (costo ${ (totalCost * 100).toLocaleString('es-AR', { maximumFractionDigits: 2 }) }%)</option>`;
            }).join('');
            select.value = Object.prototype.hasOwnProperty.call(CARD_PLANS, currentPlanId)
                ? currentPlanId
                : Object.keys(CARD_PLANS)[0];

            const hint = document.getElementById('cardPlanHint');
            hint.textContent = 'Para todos los productos: precio en cuotas = efectivo / (1 - costo total), redondeado a $100. Mercado Pago incluye IVA sobre la comisión.';
        }

        function calculateCardCharges(cardAmount, planId = document.getElementById('cardPlanSelect').value) {
            const plan = CARD_PLANS[planId];
            if (!plan) throw new Error('Selecciona un plan de tarjeta válido.');
            const commissionRate = plan.provider === 'mp'
                ? plan.rate + MERCADO_PAGO_BASE_COMMISSION_RATE
                : plan.rate;
            const totalCostRate = commissionRate * (plan.provider === 'mp' ? 1 + MERCADO_PAGO_VAT_RATE : 1);
            const cardTotal = Math.round((cardAmount / (1 - totalCostRate)) / 100) * 100;
            const commission = Math.round(cardTotal * commissionRate);
            const vat = plan.provider === 'mp' ? Math.round(commission * MERCADO_PAGO_VAT_RATE) : 0;
            return { commission, vat, total: cardTotal - cardAmount };
        }

        async function updateDollarRate() {
            if (!requireAdmin()) return;
            const input = parseFloat(document.getElementById('dailyDollarRate').value);
            if (!Number.isFinite(input) || input <= 0) {
                showToast('Ingresa una cotización del dólar válida.');
                return;
            }
            let result;
            try {
                result = await callSecureFunction('updateDollarRate', { rate: input });
                if (!result || result.rate !== input || !Array.isArray(result.phones)) {
                    throw new Error('El backend devolvió una respuesta inválida. Vuelve a iniciar sesión para comprobar la cotización.');
                }
            } catch (error) {
                console.error('No se pudo actualizar la cotización segura:', error);
                document.getElementById('dailyDollarRate').value = dailyDollarRate || '';
                showToast(`${error.message || 'No se pudo confirmar la cotización.'} Vuelve a iniciar sesión para comprobar el valor guardado.`);
                return;
            }
            dailyDollarRate = input;
            PHONES = result.phones.map(phone => posState.ticket.some(item => item.type === 'phone' && item.id === phone.id)
                ? { ...phone, status: 'Reservado' } : phone);
            normalizeCommercialData();
            localStorage.setItem('bestore_internal_dollar_rate', String(dailyDollarRate));
            localStorage.setItem('bestore_internal_phones', JSON.stringify(PHONES));
            renderDashboard();
            renderAccTable();
            renderPhonesTable();
            renderPOSItemsGrid();
            if (openCategoryId) showCategoryProducts(openCategoryId);
            showToast('Cotización actualizada. Los precios seguros de celulares en USD se recalcularon.');
        }

        /* ACCESSORIES TABLE LOGIC */
        function renderAccTable() {
            const body = document.getElementById('accTableBody');
            const admin = isAdmin();
            document.getElementById('accCostColumn').hidden = !admin;
            document.getElementById('accCostHeader').hidden = !admin;
            const search = document.getElementById('accSearchInput').value.toLowerCase();
            const cat = document.getElementById('accCategoryFilter').value;
            const subcategory = document.getElementById('accSubcategoryFilter').value;
            const sort = document.getElementById('accSort').value;

            const filtered = PRODUCTS.filter(p => {
                const matchesCat = cat === 'ALL' || p.category === cat;
                const matchesSubcategory = subcategory === 'ALL' || p.subcategory === subcategory;
                const matchesSearch = p.title.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search) || p.id.toLowerCase().includes(search) || getAccessorySubcategoryName(p.category, p.subcategory).toLowerCase().includes(search);
                return matchesCat && matchesSubcategory && matchesSearch;
            }).sort((first, second) => {
                if (sort === 'stock-asc') return first.stock - second.stock || first.title.localeCompare(second.title);
                if (sort === 'stock-desc') return second.stock - first.stock || first.title.localeCompare(second.title);
                if (sort === 'price-asc') return first.price - second.price || first.title.localeCompare(second.title);
                if (sort === 'price-desc') return second.price - first.price || first.title.localeCompare(second.title);
                return first.title.localeCompare(second.title);
            });

            if (filtered.length === 0) {
                body.innerHTML = `<tr class="accessory-empty"><td colspan="${admin ? 8 : 7}" class="p-8 text-center text-slate-400">No se encontraron productos en el inventario.</td></tr>`;
                renderAccTableTotals(filtered);
                return;
            }

            body.innerHTML = filtered.map(item => `
                <tr class="hover:bg-slate-50 transition ${item.status === 'Anulado' ? 'opacity-60 bg-slate-100' : ''}">
                    <td class="accessory-title p-3.5">
                        <div class="accessory-product-cell flex items-center gap-3">
                            <div>
                                <span class="font-bold text-slate-900 block">${item.title}</span>
                                <span class="text-[10px] text-slate-400 font-mono-num">SKU: ${item.id}</span>
                            </div>
                        </div>
                    </td>
                    <td data-label="Marca" class="accessory-field p-3.5 font-semibold text-slate-700">${item.brand}</td>
                    <td data-label="Categoría" class="accessory-field p-3.5 font-medium text-slate-600">
                        <span class="block">${getCategoryName(item.category)}</span>
                        ${['fundas', 'proteccion'].includes(item.category) ? `<span class="text-[10px] text-brand-600">${getAccessorySubcategoryName(item.category, item.subcategory)}</span>` : ''}
                    </td>
                    <td data-label="Stock" class="accessory-field p-3.5">
                        <div class="accessory-stock-cell flex items-center gap-2">
                            <span class="font-bold font-mono-num text-xs ${item.stock <= item.minStock ? 'text-amber-600 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200' : 'text-slate-800'}">
                                ${item.stock} un. ${item.status === 'Anulado' ? '<span class="ml-1 text-[9px] uppercase">Anulado</span>' : ''}
                            </span>
                            ${admin ? `<div class="flex flex-col gap-0.5">
                                <button onclick="quickAddStock('${item.id}', 1)" class="w-4 h-4 bg-slate-200 hover:bg-slate-300 rounded text-[9px] flex items-center justify-center font-bold">+</button>
                                <button onclick="quickAddStock('${item.id}', -1)" class="w-4 h-4 bg-slate-200 hover:bg-slate-300 rounded text-[9px] flex items-center justify-center font-bold">-</button>
                            </div>` : ''}
                        </div>
                    </td>
                    ${admin ? `<td data-label="Costo" class="accessory-field p-3.5 font-mono-num font-semibold text-slate-600">$${formatOptionalMoney(item.cost)}</td>` : ''}
                    <td data-label="Lista" class="accessory-field p-3.5 font-mono-num font-bold text-slate-900">
                        ${item.currency === 'USD'
                            ? `<span class="block">USD ${formatOptionalMoney(item.priceUsd)}</span><span class="text-[10px] font-semibold text-slate-500">ARS $${formatOptionalMoney(item.price)}</span>`
                            : `$${formatOptionalMoney(item.price)}`}
                    </td>
                    <td data-label="Efectivo" class="accessory-field p-3.5 font-mono-num font-bold text-emerald-600">$${formatOptionalMoney(item.cashPrice)}</td>
                    <td class="accessory-actions p-3.5 text-center">
                        <div class="flex items-center justify-center gap-2">
                            ${admin ? `<button onclick="editProduct('${item.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs" title="Editar">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button onclick="toggleProductStatus('${item.id}')" class="p-1.5 rounded-lg ${item.status === 'Anulado' ? 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700' : 'bg-amber-50 hover:bg-amber-100 text-amber-700'} text-xs" title="${item.status === 'Anulado' ? 'Reactivar producto' : 'Anular producto'}">
                                <i class="fa-solid ${item.status === 'Anulado' ? 'fa-rotate-left' : 'fa-ban'}"></i>
                            </button>
                            <button onclick="deleteProduct('${item.id}')" class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs" title="Eliminar del inventario">
                                <i class="fa-solid fa-trash"></i>
                            </button>` : '<span class="text-[10px] text-slate-400">Solo lectura</span>'}
                        </div>
                    </td>
                </tr>
            `).join('');
            renderAccTableTotals(filtered);
        }

        function renderAccTableTotals(products) {
            const totals = products.reduce((result, product) => ({
                stock: result.stock + (Number(product.stock) || 0),
                cost: result.cost + ((Number(product.cost) || 0) * (Number(product.stock) || 0)),
                sale: result.sale + ((Number(product.price) || 0) * (Number(product.stock) || 0))
            }), { stock: 0, cost: 0, sale: 0 });
            const hasMissingCost = products.some(product => product.cost === null || product.cost === undefined || !Number.isFinite(Number(product.cost)));
            const hasMissingPrice = products.some(product => product.price === null || product.price === undefined || !Number.isFinite(Number(product.price)));
            const totalsElement = document.getElementById('accTableTotals');
            totalsElement.classList.toggle('sm:grid-cols-3', isAdmin());
            totalsElement.classList.toggle('sm:grid-cols-2', !isAdmin());
            totalsElement.innerHTML = `
                <div><span class="block text-slate-500">Cantidad total</span><strong class="font-mono-num text-sm text-slate-900">${totals.stock} un.</strong></div>
                ${isAdmin() ? `<div><span class="block text-slate-500">Valor a costo</span><strong class="font-mono-num text-sm text-slate-900">${hasMissingCost ? '—' : `$${formatOptionalMoney(totals.cost)}`}</strong></div>` : ''}
                <div><span class="block text-emerald-700">Valor a precio de lista</span><strong class="font-mono-num text-sm text-emerald-700">${hasMissingPrice ? '—' : `$${formatOptionalMoney(totals.sale)}`}</strong></div>
            `;
        }

        /* PHONES TABLE LOGIC */
        function renderPhonesTable() {
            const body = document.getElementById('phonesTableBody');
            const search = document.getElementById('phoneSearchInput').value.toLowerCase();
            const cond = document.getElementById('phoneConditionFilter').value;

            const filtered = PHONES.filter(p => {
                const matchesCond = cond === 'ALL' || (cond === 'Nuevo' ? p.condition === 'Nuevo' : p.condition.includes('Usado'));
                const matchesSearch = p.model.toLowerCase().includes(search) || p.imei.toLowerCase().includes(search) || p.color.toLowerCase().includes(search) || p.storage.toLowerCase().includes(search);
                return matchesCond && matchesSearch;
            });

            if (filtered.length === 0) {
                body.innerHTML = `<tr><td colspan="8" class="p-8 text-center text-slate-400">No hay smartphones registrados con este criterio.</td></tr>`;
                return;
            }

            body.innerHTML = filtered.map(item => `
                <tr class="hover:bg-slate-50 transition">
                    <td class="p-3.5">
                        <div class="flex items-center gap-3">
                            <div>
                                <span class="font-bold text-slate-900 block">${item.brand} ${item.model}</span>
                                <span class="text-[10px] text-slate-400 font-mono-num">ID: ${item.id}</span>
                            </div>
                        </div>
                    </td>
                    <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${item.condition === 'Nuevo' ? 'bg-emerald-100 text-emerald-800' : 'bg-purple-100 text-purple-800'}">
                            ${item.condition}
                        </span>
                        ${item.issues?.length ? `<p class="mt-1 text-[10px] text-amber-700">${item.issues.map(getPhoneIssueName).join(' · ')}</p>` : ''}
                    </td>
                    <td class="p-3.5 font-mono-num font-bold text-xs ${item.battery >= 85 ? 'text-emerald-600' : 'text-amber-600'}">
                        ${item.battery}%
                    </td>
                    <td class="p-3.5 font-medium text-slate-700">${item.storage} - ${item.color}</td>
                    <td class="p-3.5 font-mono-num text-xs font-semibold text-slate-600">${item.imei}</td>
                    <td class="p-3.5 font-mono-num font-bold text-slate-900">$${item.price.toLocaleString('es-AR')}</td>
                    <td class="p-3.5">
                        <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${item.status === 'En Stock' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'}">
                            ${item.status}
                        </span>
                    </td>
                    <td class="p-3.5 text-center">
                        <div class="flex items-center justify-center gap-2">
                            ${item.status === 'En Stock' ? `
                                <button onclick="addPhoneToPOS('${item.id}')" class="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 font-bold text-xs flex items-center gap-1" title="Vender en Caja">
                                    <i class="fa-solid fa-cart-plus"></i> Vender
                                </button>
                            ` : ''}
                            ${isAdmin() && item.status === 'En Stock' ? `<button onclick="markPhoneSold('${item.id}')" class="p-1.5 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-800 text-xs" title="Marcar vendido"><i class="fa-solid fa-check"></i></button>` : ''}
                            ${isAdmin() ? `<button onclick="editPhone('${item.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-600 text-xs" title="Editar">
                                <i class="fa-solid fa-pen"></i>
                            </button>
                            <button onclick="deletePhone('${item.id}')" class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs" title="Eliminar"><i class="fa-solid fa-trash"></i></button>` : '<span class="text-[10px] text-slate-400">Solo lectura</span>'}
                        </div>
                    </td>
                </tr>
            `).join('');
        }

        /* POINT OF SALE (POS) TICKET ENGINE */
        function renderPOSCategories() {
            const container = document.getElementById('posCategoryPills');
            const cats = [{ id: 'ALL', label: 'Todos los Productos' }, ...CATEGORIES, { id: 'celulares', label: 'Smartphone Stock' }];

            container.innerHTML = cats.map(c => `
                <button 
                    onclick="setPOSCategory('${c.id}')" 
                    class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition border ${posState.selectedCategory === c.id ? 'bg-emerald-600 text-white border-transparent shadow-sm' : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'}"
                >
                    ${c.name || c.label}
                </button>
            `).join('');
        }

        function setPOSCategory(catId) {
            posState.selectedCategory = catId;
            if (catId !== 'celulares') posState.phoneConditionFilter = 'ALL';
            renderPOSCategories();
            renderPOSItemsGrid();
        }

        function filterPOSItems() {
            renderPOSItemsGrid();
        }

        function handleBarcodeScan(event) {
            if (event.key !== 'Enter') return;
            event.preventDefault();
            const code = event.target.value.trim().toLowerCase();
            if (!code) return;

            const product = PRODUCTS.find(item => item.id.toLowerCase() === code || item.barcode?.toLowerCase() === code);
            const phone = PHONES.find(item => item.id.toLowerCase() === code || item.imei.toLowerCase() === code);
            const item = product || phone;

            if (!item) {
                showToast('No se encontró ningún producto con ese código.');
            } else {
                addPOSItem(item.id, product ? 'acc' : 'phone');
            }

            event.target.value = '';
            event.target.focus();
        }

        function renderPOSItemsGrid() {
            const grid = document.getElementById('posItemsGrid');
            const search = document.getElementById('posSearchInput').value.toLowerCase();
            const cat = posState.selectedCategory;

            let itemsList = [];

            if (cat !== 'celulares') {
                PRODUCTS.forEach(p => {
                    if ((cat === 'ALL' || p.category === cat) && p.stock > 0 && p.status !== 'Anulado') {
                        if (p.title.toLowerCase().includes(search) || p.brand.toLowerCase().includes(search) || p.id.toLowerCase().includes(search)) {
                            itemsList.push({ ...p, type: 'acc' });
                        }
                    }
                });
            }

            if (cat === 'ALL' || cat === 'celulares') {
                PHONES.forEach(ph => {
                    if (ph.status === 'En Stock' && (posState.phoneConditionFilter === 'ALL' || ph.condition === posState.phoneConditionFilter)) {
                        const title = `${ph.brand} ${ph.model} ${ph.storage} (${ph.condition})`;
                        if (title.toLowerCase().includes(search) || ph.imei.toLowerCase().includes(search)) {
                            itemsList.push({
                                id: ph.id,
                                title: title,
                                category: 'celulares',
                                brand: ph.brand,
                                price: ph.price,
                                cashPrice: ph.price,
                                stock: 1,
                                type: 'phone',
                                imei: ph.imei
                            });
                        }
                    }
                });
            }

            if (itemsList.length === 0) {
                grid.innerHTML = `<div class="col-span-full py-12 text-center text-slate-400 text-xs">No hay productos disponibles en stock con este filtro.</div>`;
                return;
            }

            itemsList.sort((first, second) => first.price - second.price);

            grid.innerHTML = itemsList.map(item => `
                <div onclick="addPOSItem('${item.id}', '${item.type}')" class="pos-product-card custom-card custom-card-hover p-3 flex flex-col cursor-pointer bg-white">
                    <div class="shrink-0">
                        <span class="inline-block bg-slate-100 text-slate-700 text-[9px] font-bold px-1.5 py-0.5 rounded">${item.type === 'phone' ? 'Celular · ' : ''}Stock: ${item.stock}</span>
                        <span class="text-[9px] font-bold text-brand-600 uppercase tracking-wider block truncate mt-1">${item.brand}</span>
                    </div>
                    <h4 class="pos-product-title text-xs font-bold text-slate-900 leading-snug">${item.title}</h4>
                    <div class="shrink-0 pt-2 mt-1 border-t border-bonewhite-border flex flex-wrap items-baseline justify-between gap-1">
                        <span class="pos-product-price text-xs font-extrabold font-mono-num text-slate-900">$${item.price.toLocaleString('es-AR')}</span>
                        <span class="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">+ Agregar</span>
                    </div>
                </div>
            `).join('');
            grid.querySelectorAll('.pos-product-title').forEach((title, index) => {
                title.title = itemsList[index].title;
            });
        }

        async function addPOSItem(id, type) {
            if (posQuoteInProgress || posOperationInProgress || pendingSaleId) return;
            let foundItem = null;

            if (type === 'acc') {
                foundItem = PRODUCTS.find(p => p.id === id);
            } else if (type === 'phone') {
                const ph = PHONES.find(p => p.id === id);
                if (ph) {
                    foundItem = {
                        id: ph.id,
                        title: `${ph.brand} ${ph.model} ${ph.storage} (${ph.condition})`,
                        price: ph.price,
                        cashPrice: ph.price,
                        type: 'phone',
                        imei: ph.imei,
                        maxStock: 1
                    };
                }
            }

            if (!foundItem) return;

            const existingIndex = posState.ticket.findIndex(t => t.id === id);
            let quoteId = null;
            if (type === 'phone' && existingIndex === -1) {
                if (PHONES.find(phone => phone.id === id)?.status !== 'En Stock') return;
                posQuoteInProgress = true;
                try {
                    quoteId = createOperationId();
                    const quote = await callSecureFunction('quotePhone', { id, quoteId });
                    if (!quote || quote.quoteId !== quoteId || !Number.isSafeInteger(quote.priceCents) || quote.priceCents < 0) {
                        throw new Error('El backend devolvió una cotización inválida.');
                    }
                    foundItem.price = quote.priceCents / 100;
                    foundItem.cashPrice = foundItem.price;
                } catch (error) {
                    console.error('No se pudo fijar el precio del celular:', error);
                    showToast(error.message || 'No se pudo fijar el precio del celular.');
                    return;
                } finally {
                    posQuoteInProgress = false;
                }
            }

            if (existingIndex > -1) {
                if (type === 'phone') {
                    showToast("Este celular único ya está cargado en el ticket.");
                    return;
                }
                if (foundItem.stock > 0) {
                    posState.ticket[existingIndex].quantity += 1;
                } else {
                    showToast("No hay más unidades en stock disponible.");
                    return;
                }
            } else {
                posState.ticket.push({
                    id: foundItem.id,
                    title: foundItem.title,
                    price: foundItem.price,
                    cashPrice: foundItem.cashPrice,
                    quantity: 1,
                    type,
                    imei: foundItem.imei || null,
                    ...(quoteId ? { quoteId } : {}),
                    maxStock: type === 'acc' ? foundItem.stock : 1
                });
            }

            if (!reservePOSItem(foundItem.id, type, 1)) {
                if (existingIndex > -1) posState.ticket[existingIndex].quantity -= 1;
                else posState.ticket.pop();
                return;
            }
            persistTicketDraft();
            renderPOSTicket();
            renderPOSItemsGrid();
            renderAccTable();
            renderPhonesTable();
            showToast(`"${foundItem.title.substring(0, 20)}..." agregado a la caja`);
        }

        function addPhoneToPOS(phoneId) {
            switchTab('pos');
            addPOSItem(phoneId, 'phone');
        }

        async function cancelTicketQuotes(items) {
            const quoteIds = items.map(item => item.quoteId).filter(Boolean);
            if (!quoteIds.length) return true;
            posQuoteInProgress = true;
            try {
                await callSecureFunction('cancelPhoneQuotes', { quoteIds });
                return true;
            } catch (error) {
                console.error('No se pudo cancelar la cotización:', error);
                showToast(error.message || 'No se pudo cancelar la cotización del celular.');
                return false;
            } finally {
                posQuoteInProgress = false;
            }
        }

        async function updatePOSTicketQty(id, delta) {
            if (posQuoteInProgress || posOperationInProgress || pendingSaleId) return;
            const index = posState.ticket.findIndex(t => t.id === id);
            if (index > -1) {
                const item = posState.ticket[index];
                if (delta < 0 && item.quantity + delta <= 0 && !await cancelTicketQuotes([item])) return;
                if (delta > 0 && !reservePOSItem(id, item.type, 1)) return;
                if (delta < 0) releasePOSItem(id, item.type, Math.min(item.quantity, Math.abs(delta)));
                item.quantity += delta;
                if (posState.ticket[index].quantity <= 0) {
                    posState.ticket.splice(index, 1);
                }
            }
            persistTicketDraft();
            renderPOSTicket();
            renderPOSItemsGrid();
            renderAccTable();
            renderPhonesTable();
        }

        async function clearPOSTicket() {
            if (posQuoteInProgress || posOperationInProgress || pendingSaleId) return;
            if (!await cancelTicketQuotes(posState.ticket)) return;
            posState.ticket.forEach(item => releasePOSItem(item.id, item.type, item.quantity));
            posState.ticket = [];
            persistTicketDraft();
            document.getElementById('posCanjeDeduction').value = '';
            renderPOSTicket();
            renderPOSItemsGrid();
            renderAccTable();
            renderPhonesTable();
        }

        function reservePOSItem(id, type, quantity) {
            if (type === 'acc') {
                const product = PRODUCTS.find(item => item.id === id);
                if (!product || product.stock < quantity) {
                    showToast('No hay más unidades en stock disponible.');
                    return false;
                }
                product.stock -= quantity;
            } else {
                const phone = PHONES.find(item => item.id === id);
                if (!phone || phone.status !== 'En Stock') return false;
                phone.status = 'Reservado';
            }
            saveLocalState();
            return true;
        }

        function releasePOSItem(id, type, quantity) {
            if (type === 'acc') {
                const product = PRODUCTS.find(item => item.id === id);
                if (product) product.stock += quantity;
            } else {
                const phone = PHONES.find(item => item.id === id);
                if (phone?.status === 'Reservado') phone.status = 'En Stock';
            }
            saveLocalState();
        }

        function setPOSPaymentMethod(method) {
            if (!document.getElementById('cardPlanSelect').options.length) updatePOSCardPlanOptions();
            posState.paymentMethod = method;
            const buttonIds = { cash: 'posPayCash', transfer: 'posPayTransfer', card: 'posPayCard', mixed: 'posPayMixed', account: 'posPayAccount' };
            Object.entries(buttonIds).forEach(([key, id]) => {
                document.getElementById(id).className = key === method
                    ? 'py-2 px-2 rounded-xl bg-emerald-50 border border-emerald-500 text-emerald-700 font-bold text-center transition'
                    : 'py-2 px-2 rounded-xl bg-slate-100 text-slate-600 border border-transparent font-medium text-center transition';
            });
            document.getElementById('cardPlanSelect').classList.toggle('hidden', method !== 'card' && method !== 'mixed' && method !== 'account');
            document.getElementById('mixedPaymentFields').classList.toggle('hidden', method !== 'mixed');
            document.getElementById('accountPaymentFields').classList.toggle('hidden', method !== 'account');

            if (posState.ticket.length && !pendingSaleId) persistTicketDraft();
            calculatePOSTotals();
        }

        function renderPOSTicket() {
            const container = document.getElementById('posTicketList');
            updatePOSCardPlanOptions();

            if (posState.ticket.length === 0) {
                container.innerHTML = `
                    <div class="text-center py-10 text-slate-400 space-y-2">
                        <i class="fa-solid fa-cart-shopping text-3xl text-slate-300"></i>
                        <p class="text-xs">El ticket de venta está vacío.</p>
                        <p class="text-[10px]">Haz clic en los productos a la izquierda para sumarlos.</p>
                    </div>
                `;
            } else {
                container.innerHTML = posState.ticket.map(item => `
                    <div class="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex items-center justify-between gap-2">
                        <div class="min-w-0 flex-1">
                            <h4 class="text-xs font-bold text-slate-900 truncate">${item.title}</h4>
                            <div class="text-[10px] text-slate-500 font-mono-num flex items-center gap-2">
                                <span>$${item.price.toLocaleString('es-AR')} un.</span>
                                ${item.imei ? `<span class="bg-slate-200 px-1 rounded text-slate-700">IMEI: ${item.imei}</span>` : ''}
                            </div>
                        </div>
                        
                        <div class="flex items-center gap-2 shrink-0">
                            ${item.type === 'acc' ? `
                                <div class="flex items-center gap-1 bg-white border border-slate-200 rounded-lg p-0.5">
                                    <button onclick="updatePOSTicketQty('${item.id}', -1)" class="w-5 h-5 rounded hover:bg-slate-100 text-xs font-bold text-slate-600 flex items-center justify-center">-</button>
                                    <span class="text-xs font-bold font-mono-num px-1">${item.quantity}</span>
                                    <button onclick="updatePOSTicketQty('${item.id}', 1)" class="w-5 h-5 rounded hover:bg-slate-100 text-xs font-bold text-slate-600 flex items-center justify-center">+</button>
                                </div>
                            ` : `<span class="text-xs font-bold bg-purple-100 text-purple-800 px-2 py-0.5 rounded">Unidad única</span>`}
                            
                            <button onclick="updatePOSTicketQty('${item.id}', -999)" class="text-slate-400 hover:text-red-600 text-xs p-1">
                                <i class="fa-solid fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `).join('');
            }

            calculatePOSTotals();
        }

        function calculatePOSTotals() {
            const subtotal = posState.ticket.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;
            let canjeVal = parseFloat(document.getElementById('posCanjeDeduction').value) || 0;
            const mixedCard = parseFloat(document.getElementById('mixedCardAmount').value) || 0;
            const accountCard = parseFloat(document.getElementById('accountCardAmount').value) || 0;
            const cardBase = posState.paymentMethod === 'mixed' ? mixedCard : posState.paymentMethod === 'account' ? accountCard : Math.max(0, subtotal - canjeVal);
            const cardCharges = ['mixed', 'card', 'account'].includes(posState.paymentMethod) ? calculateCardCharges(cardBase) : { commission: 0, vat: 0, total: 0 };
            const surcharge = cardCharges.total;
            document.getElementById('posSurchargeRow').classList.toggle('hidden', surcharge === 0);
            document.getElementById('posSurcharge').textContent = `+$${surcharge.toLocaleString('es-AR')} (costo cuotas)`;
            let finalTotal = Math.max(0, subtotal + surcharge - canjeVal);

            document.getElementById('posSubtotal').textContent = `$${subtotal.toLocaleString('es-AR')}`;
            document.getElementById('posTotal').textContent = `$${finalTotal.toLocaleString('es-AR')}`;
            const accountPaid = ['accountCashAmount', 'accountTransferAmount', 'accountCardAmount']
                .reduce((sum, id) => sum + (parseFloat(document.getElementById(id).value) || 0), 0);
            document.getElementById('posAccountBalanceRow').classList.toggle('hidden', posState.paymentMethod !== 'account');
            document.getElementById('posAccountBalance').textContent = `$${Math.max(0, subtotal - accountPaid).toLocaleString('es-AR')}`;
        }

        function createOperationId() {
            if (crypto.randomUUID) return crypto.randomUUID();
            const bytes = crypto.getRandomValues(new Uint8Array(16));
            bytes[6] = (bytes[6] & 0x0f) | 0x40;
            bytes[8] = (bytes[8] & 0x3f) | 0x80;
            const hex = [...bytes].map(value => value.toString(16).padStart(2, '0')).join('');
            return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
        }

        function saveTicketDraft() {
            const user = firebase.auth().currentUser;
            if (!user) throw new Error('La sesión venció. No se pudo guardar el ticket pendiente.');
            const pendingSale = pendingSaleId ? SALES.find(sale => sale.id === pendingSaleId) : null;
            localStorage.setItem(`bestore_ticket_draft_${user.uid}`, JSON.stringify({
                ticket: posState.ticket, paymentMethod: posState.paymentMethod, pendingSaleId, pendingSale
            }));
        }

        function persistTicketDraft() {
            try {
                saveTicketDraft();
                return true;
            } catch (error) {
                console.error('No se pudo guardar el ticket pendiente:', error);
                showToast('No se pudo guardar el ticket en este dispositivo. Revisa el almacenamiento antes de continuar.');
                return false;
            }
        }

        function restoreTicketDraft(uid, inventoryRefreshed) {
            posState.ticket = [];
            posState.paymentMethod = 'transfer';
            pendingSaleId = null;
            posOperationInProgress = false;
            const saved = localStorage.getItem(`bestore_ticket_draft_${uid}`);
            if (!saved) return;
            let draft;
            try {
                draft = JSON.parse(saved);
            } catch (error) {
                console.error('No se pudo leer el ticket pendiente:', error);
                throw new Error('No se pudo recuperar el ticket pendiente de este dispositivo.');
            }
            if (!draft || !Array.isArray(draft.ticket) ||
                draft.ticket.some(item => !item || typeof item.id !== 'string' || !Number.isSafeInteger(item.quantity) || item.quantity <= 0 ||
                    !['phone', 'acc'].includes(item.type) || !Number.isFinite(item.price) || item.price < 0 ||
                    (item.type === 'phone' && typeof item.quoteId !== 'string'))) {
                throw new Error('El ticket pendiente de este dispositivo es inválido. Solicita una revisión antes de continuar.');
            }
            if (draft.pendingSaleId) {
                if (!draft.pendingSale || draft.pendingSale.id !== draft.pendingSaleId || draft.pendingSale.status !== 'Pendiente de emisión') {
                    throw new Error('No se encontró el comprobante pendiente de este dispositivo. Solicita una revisión antes de continuar.');
                }
                const index = SALES.findIndex(sale => sale.backendOperationId === draft.pendingSale.backendOperationId);
                if (index >= 0 && SALES[index].status === 'Confirmada') {
                    saveTicketDraft();
                    return;
                }
                if (index >= 0) SALES[index] = draft.pendingSale;
                else SALES.unshift(draft.pendingSale);
            }
            posState.ticket = draft.ticket;
            if (['cash', 'transfer', 'mixed', 'card', 'account'].includes(draft.paymentMethod)) posState.paymentMethod = draft.paymentMethod;
            pendingSaleId = draft.pendingSaleId || null;
            posOperationInProgress = Boolean(pendingSaleId);
            posState.ticket.forEach(item => {
                if (item.type === 'phone') {
                    const phone = PHONES.find(entry => entry.id === item.id);
                    if (phone && phone.status === 'En Stock') phone.status = 'Reservado';
                } else if (inventoryRefreshed) {
                    const product = PRODUCTS.find(entry => entry.id === item.id);
                    if (product) product.stock = Math.max(0, product.stock - item.quantity);
                }
            });
        }

        async function processPOSCheckout() {
            if (posQuoteInProgress || posOperationInProgress || pendingSaleId) return;
            if (posState.ticket.length === 0) {
                showToast("Cargá al menos un producto al ticket antes de cobrar.");
                return;
            }
            if (!persistTicketDraft()) return;
            const customerName = document.getElementById('posCustomerName').value.trim() || 'Consumidor Final';
            if (posState.paymentMethod === 'account' && customerName.toLowerCase() === 'consumidor final') {
                showToast('Indica el nombre del cliente para registrar la deuda.');
                return;
            }
            const customerPhone = document.getElementById('posCustomerPhone').value.trim() || '-';
            const canjeVal = parseFloat(document.getElementById('posCanjeDeduction').value) || 0;
            if (!Number.isFinite(canjeVal) || canjeVal < 0) {
                showToast('Ingresa un descuento de canje válido.');
                return;
            }
            if (canjeVal > 0) {
                showToast('Plan canje todavía no está integrado al backend seguro. Quita el descuento para continuar.');
                return;
            }

            const subtotal = posState.ticket.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0) / 100;
            const mixedCash = parseFloat(document.getElementById('mixedCashAmount').value) || 0;
            const mixedTransfer = parseFloat(document.getElementById('mixedTransferAmount').value) || 0;
            const mixedCard = parseFloat(document.getElementById('mixedCardAmount').value) || 0;
            const accountAmounts = ['accountCashAmount', 'accountTransferAmount', 'accountCardAmount']
                .map(id => document.getElementById(id).value === '' ? 0 : Number(document.getElementById(id).value));
            const netTotal = Math.max(0, subtotal - canjeVal);
            if (posState.paymentMethod === 'mixed' && [mixedCash, mixedTransfer, mixedCard].some(amount => !Number.isFinite(amount) || amount < 0)) {
                showToast('Ingresa importes válidos para cada medio de pago.');
                return;
            }
            if (posState.paymentMethod === 'mixed' && Math.round((mixedCash + mixedTransfer + mixedCard) * 100) !== Math.round(netTotal * 100)) {
                showToast('El pago mixto debe completar el importe a cobrar.');
                return;
            }
            if (posState.paymentMethod === 'account' && (accountAmounts.some(value => !Number.isFinite(value) || value < 0) ||
                accountAmounts.reduce((sum, value) => sum + Math.round(value * 100), 0) >= Math.round(netTotal * 100))) {
                showToast('Ingresa pagos iniciales válidos menores al total de la venta.');
                return;
            }
            const cardBase = posState.paymentMethod === 'mixed' ? mixedCard : posState.paymentMethod === 'account' ? accountAmounts[2] : posState.paymentMethod === 'card' ? netTotal : 0;
            const cardCharges = ['mixed', 'card', 'account'].includes(posState.paymentMethod) ? calculateCardCharges(cardBase) : { commission: 0, vat: 0, total: 0 };
            const surcharge = cardCharges.total;
            let total = netTotal + surcharge;
            const backendPayment = {
                cashCents: Math.round((posState.paymentMethod === 'mixed' ? mixedCash : posState.paymentMethod === 'account' ? accountAmounts[0] : posState.paymentMethod === 'cash' ? total : 0) * 100),
                transferCents: Math.round((posState.paymentMethod === 'mixed' ? mixedTransfer : posState.paymentMethod === 'account' ? accountAmounts[1] : posState.paymentMethod === 'transfer' ? total : 0) * 100),
                cardBaseCents: Math.round(cardBase * 100),
                ...(cardBase > 0 ? { cardPlan: document.getElementById('cardPlanSelect').value } : {})
            };

            posOperationInProgress = true;
            const checkoutButton = document.getElementById('posCheckoutButton');
            checkoutButton.disabled = true;
            checkoutButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i><span>Finalizando venta...</span>';
            const operationId = createOperationId();
            const saleRecord = {
                id: operationId,
                backendOperationId: operationId,
                backendPayment,
                backendSubmissionStarted: false,
                date: `${new Date().toLocaleDateString('es-AR')} ${new Date().toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' })}`,
                customerName: customerName,
                customerPhone: customerPhone,
                items: posState.ticket.map(item => ({ ...item })),
                status: 'Pendiente de emisión',
                paymentMethod: { cash: 'Efectivo', transfer: 'Transferencia', mixed: 'Pago mixto', account: 'Cuenta corriente', card: 'Tarjeta/Cuotas' }[posState.paymentMethod],
                paymentVersion: 2,
                cardPlan: posState.paymentMethod === 'mixed' || posState.paymentMethod === 'card'
                    ? CARD_PLANS[document.getElementById('cardPlanSelect').value]?.label || ''
                    : '',
                paymentBreakdown: {
                    cash: posState.paymentMethod === 'mixed' ? mixedCash : posState.paymentMethod === 'cash' ? total : 0,
                    transfer: posState.paymentMethod === 'mixed' ? mixedTransfer : posState.paymentMethod === 'transfer' ? total : 0,
                    card: posState.paymentMethod === 'mixed' ? mixedCard + surcharge : posState.paymentMethod === 'card' ? total : 0
                },
                cardCommission: cardCharges.commission,
                cardCommissionVat: cardCharges.vat,
                canjeDeduction: canjeVal,
                surcharge: surcharge,
                subtotal: subtotal,
                total: total
            };

            SALES.unshift(saleRecord);
            let client = CLIENTS.find(item => item.name.toLowerCase() === customerName.toLowerCase());
            if (!client && customerName !== 'Consumidor Final') {
                client = { id: `CLI-${Date.now()}`, name: customerName, phone: customerPhone === '-' ? '' : customerPhone, email: '', purchaseCount: 0 };
                CLIENTS.push(client);
            }
            if (client) {
                client.purchaseCount = (client.purchaseCount || 0) + 1;
            }
            lastCreatedSale = saleRecord;
            pendingSaleId = saleRecord.id;
            if (!persistTicketDraft()) {
                showToast('El comprobante no pudo guardarse en este dispositivo. No se envió al backend.');
                openReceiptModal(saleRecord);
                return;
            }
            await finalizePendingSale();
        }

        function cashRegisterDate() {
            return new Date().toLocaleDateString('es-AR');
        }

        async function showLegacyMigrationPreview() {
            if (!requireAdmin()) return;
            const panel = document.getElementById('migrationPreview');
            const status = document.getElementById('migrationPreviewStatus');
            const inventory = document.getElementById('migrationPreviewInventory');
            const sales = document.getElementById('migrationPreviewSales');
            const button = document.getElementById('previewMigrationButton');
            panel.classList.remove('hidden');
            status.textContent = 'Consultando el backend seguro...';
            inventory.replaceChildren();
            sales.replaceChildren();
            button.disabled = true;
            try {
                const response = await firebase.app().functions('us-central1').httpsCallable('previewLegacyMigration')();
                const preview = response.data;
                if (!preview || !Array.isArray(preview.inventory) || !Array.isArray(preview.sales)) {
                    throw new Error('El backend devolvió una respuesta inválida.');
                }
                status.textContent = `Inventario: ${preview.inventory.length} registros (${preview.inventoryIssues} con incidencias). Tickets antiguos: ${preview.sales.length} (${preview.saleIssues} con incidencias). No se modificaron datos.`;
                const renderIssues = (container, label, entries) => {
                    const title = document.createElement('h5');
                    title.className = 'font-bold text-slate-800';
                    title.textContent = label;
                    container.appendChild(title);
                    entries.filter(entry => Array.isArray(entry.issues) && entry.issues.length).forEach(entry => {
                        const line = document.createElement('p');
                        line.className = 'text-amber-700';
                        line.textContent = `${entry.id || 'Sin identificador'}: ${entry.issues.join('; ')}`;
                        container.appendChild(line);
                    });
                };
                renderIssues(inventory, 'Incidencias de inventario', preview.inventory);
                renderIssues(sales, 'Incidencias de tickets', preview.sales);
            } catch (error) {
                console.error('No se pudo consultar la vista previa de migración:', error);
                status.textContent = 'No se pudo consultar el backend seguro. Verificá que las funciones estén desplegadas y que tu usuario tenga el permiso de administrador asignado.';
            } finally {
                button.disabled = false;
            }
        }

        function summarizePayments(sales) {
            return sales.reduce((result, sale) => {
                if (sale.paymentMethod === 'Cuenta corriente') return result;
                const breakdown = sale.paymentBreakdown;
                if (sale.paymentVersion === 2 && breakdown) {
                    result.cash += breakdown.cash || 0;
                    result.transfer += breakdown.transfer || 0;
                } else {
                    result.unclassified += breakdown ? breakdown.cash || 0 : sale.paymentMethod === 'Tarjeta/Cuotas' ? 0 : sale.total;
                }
                const card = breakdown ? breakdown.card || 0 : sale.paymentMethod === 'Tarjeta/Cuotas' ? sale.total : 0;
                if (card && (sale.cardCommission == null || sale.cardCommissionVat == null)) {
                    result.cardUnknownNet += card;
                } else {
                    result.card += card - (sale.cardCommission || 0) - (sale.cardCommissionVat || 0);
                }
                return result;
            }, { cash: 0, transfer: 0, card: 0, cardUnknownNet: 0, unclassified: 0 });
        }

        async function callSecureFunction(name, payload = {}) {
            const response = await firebase.app().functions('us-central1').httpsCallable(name)(payload);
            return response.data;
        }

        async function refreshSecureInventory() {
            const inventory = await callSecureFunction('listInventory');
            if (!Array.isArray(inventory)) throw new Error('El backend devolvió un inventario inválido.');
            inventory.forEach(item => {
                if (item.type === 'acc') {
                    const product = PRODUCTS.find(entry => entry.id === item.id);
                    if (!product) return;
                    product.stock = item.stock;
                    product.price = item.priceCents / 100;
                    product.cashPrice = product.price;
                    product.status = item.active && item.stock > 0 ? 'Activo' : 'Anulado';
                } else if (item.type === 'phone') {
                    const phone = PHONES.find(entry => entry.id === item.id);
                    if (!phone) return;
                    phone.price = item.priceCents / 100;
                    phone.status = item.active && item.stock > 0 ? 'En Stock' : 'Vendido';
                }
            });
            localStorage.setItem('bestore_internal_products', JSON.stringify(PRODUCTS));
            localStorage.setItem('bestore_internal_phones', JSON.stringify(PHONES));
        }

        let stockOperationInProgress = false;
        let stockManagementRequest = 0;

        function stockPendingKey() {
            const user = firebase.auth().currentUser;
            if (!user) throw new Error('La sesión venció. Inicia sesión nuevamente.');
            return `bestore_stock_operation_${user.uid}`;
        }

        async function refreshStockManagement() {
            const status = document.getElementById('stockManagementStatus');
            const list = document.getElementById('defectiveStockList');
            const select = document.getElementById('stockWithdrawalItem');
            if (!status || !list || !select) return;
            const request = ++stockManagementRequest;
            try {
                const pending = localStorage.getItem(stockPendingKey());
                document.getElementById('retryStockOperation').classList.toggle('hidden', !pending);
                const [, cases] = await Promise.all([refreshSecureInventory(), callSecureFunction('listDefectiveStock')]);
                if (request !== stockManagementRequest) return;
                if (!Array.isArray(cases) || cases.some(entry =>
                    !/^[a-f0-9-]{36}$/i.test(entry.caseId || '') || typeof entry.name !== 'string' ||
                    !Number.isSafeInteger(entry.quantity) || entry.quantity < 1 || typeof entry.note !== 'string')) {
                    throw new Error('El backend devolvió productos fallados inválidos.');
                }
                const selected = select.value;
                select.innerHTML = '<option value="">Seleccionar producto</option>' + PRODUCTS
                    .filter(item => item.status === 'Activo' && item.stock > 0 && /^[A-Za-z0-9_-]{1,100}$/.test(item.id))
                    .map(item => `<option value="${escapeSupplierHtml(item.id)}">${escapeSupplierHtml(item.title)} · ${item.stock} disponibles</option>`).join('');
                select.value = selected;
                status.textContent = `${cases.length} registro(s) de productos fallados pendientes.${pending ? ' Hay un movimiento pendiente de confirmación; reinténtalo antes de registrar otro.' : ''}`;
                list.innerHTML = cases.map(entry => `<form onsubmit="submitDefectiveResolution(event, '${entry.caseId}')" class="border rounded-xl p-3 space-y-2 text-xs">
                    <p class="font-bold">${escapeSupplierHtml(entry.name)} · ${entry.quantity} unidad(es)</p>
                    <p class="text-slate-500">${entry.source === 'return' ? `Devolución · Ticket #${escapeSupplierHtml(String(entry.ticketNumber || ''))}` : 'Apartado desde stock'} · ${escapeSupplierHtml(entry.note)}</p>
                    <label>Resolución <input name="note" required maxlength="500" placeholder="Detalle de la resolución" class="p-2 border rounded-lg"></label>
                    <button name="resolution" value="restore" ${pending ? 'disabled' : ''} class="bg-emerald-600 text-white font-bold px-3 py-2 rounded-lg disabled:opacity-50">Reponer en stock</button>
                    <button name="resolution" value="discard" ${pending ? 'disabled' : ''} class="bg-slate-800 text-white font-bold px-3 py-2 rounded-lg disabled:opacity-50">Dar de baja</button>
                </form>`).join('');
                renderAccTable();
                renderDashboard();
                renderPOSItemsGrid();
            } catch (error) {
                if (request !== stockManagementRequest) return;
                console.error('No se pudo consultar la gestión de stock:', error);
                status.textContent = error.message || 'No se pudo consultar la gestión de stock.';
                list.innerHTML = '';
            }
        }

        async function submitStockWithdrawal(event) {
            event.preventDefault();
            const form = event.currentTarget;
            await queueStockOperation('recordStockWithdrawal', {
                operationId: createOperationId(), id: form.elements.productId.value,
                quantity: Number(form.elements.quantity.value), reason: form.elements.reason.value, note: form.elements.note.value.trim()
            });
        }

        async function submitDefectiveResolution(event, caseId) {
            event.preventDefault();
            await queueStockOperation('resolveDefectiveStock', {
                operationId: createOperationId(), caseId, resolution: event.submitter?.value,
                note: event.currentTarget.elements.note.value.trim()
            });
        }

        async function queueStockOperation(name, payload) {
            if (stockOperationInProgress) return;
            try {
                const key = stockPendingKey();
                if (localStorage.getItem(key)) throw new Error('Hay un movimiento pendiente. Reinténtalo antes de registrar otro.');
                localStorage.setItem(key, JSON.stringify({ name, payload }));
                await retryStockOperation();
            } catch (error) {
                console.error('No se pudo preparar el movimiento de stock:', error);
                showToast(error.message || 'No se pudo preparar el movimiento de stock.');
            }
        }

        async function retryStockOperation() {
            if (stockOperationInProgress) return;
            stockOperationInProgress = true;
            try {
                const key = stockPendingKey();
                const pending = JSON.parse(localStorage.getItem(key));
                if (!pending || !['recordStockWithdrawal', 'resolveDefectiveStock'].includes(pending.name) ||
                    !/^[a-f0-9-]{36}$/i.test(pending.payload?.operationId || '')) {
                    throw new Error('El movimiento pendiente es inválido. Contacta a un administrador.');
                }
                await callSecureFunction(pending.name, pending.payload);
                localStorage.removeItem(key);
                document.getElementById('stockWithdrawalForm').reset();
                showToast('Movimiento de stock registrado sin modificar las cajas.');
            } catch (error) {
                console.error('No se pudo confirmar el movimiento de stock:', error);
                const code = String(error.code || '').replace(/^functions\//, '');
                if (['failed-precondition', 'invalid-argument', 'not-found', 'permission-denied'].includes(code)) {
                    localStorage.removeItem(stockPendingKey());
                }
                showToast(error.message || 'No se confirmó el movimiento. Reinténtalo desde el dashboard.');
            } finally {
                stockOperationInProgress = false;
                await refreshStockManagement();
            }
        }

        async function refreshSecureRegisters() {
            const request = ++secureRegistersRequest;
            try {
                const statuses = await callSecureFunction('getRegisterStatus');
                if (!statuses || !['cash', 'transfer', 'card'].every(medium =>
                    statuses[medium] && typeof statuses[medium].open === 'boolean' &&
                    Number.isSafeInteger(statuses[medium].balanceCents) && statuses[medium].balanceCents >= 0 &&
                    Number.isSafeInteger(statuses[medium].openingCents) && statuses[medium].openingCents >= 0)) {
                    throw new Error('El backend devolvió el estado de cajas inválido.');
                }
                if (request !== secureRegistersRequest) return false;
                secureRegisters = statuses;
                secureRegistersLoaded = true;
                renderSecureRegisterStatus();
                renderCashRegister();
                return true;
            } catch (error) {
                if (request === secureRegistersRequest) {
                    secureRegistersLoaded = false;
                    renderSecureRegisterStatus();
                }
                throw error;
            }
        }

        function renderSecureRegisterStatus() {
            const labels = { cash: 'cashRegisterStatus', transfer: 'transferRegisterStatus', card: 'cardRegisterStatus' };
            Object.entries(labels).forEach(([medium, elementId]) => {
                const register = secureRegisters[medium];
                const status = document.getElementById(elementId);
                const text = !secureRegistersLoaded ? 'Estado sin consultar' : register.open
                    ? `Abierta · Saldo $${(register.balanceCents / 100).toLocaleString('es-AR')}`
                    : `Cerrada · Último saldo calculado $${(register.balanceCents / 100).toLocaleString('es-AR')}`;
                status.textContent = text;
                const cardStatus = document.getElementById(`${medium}RegisterCardStatus`);
                if (cardStatus) cardStatus.textContent = text;
            });
            const states = Object.values(secureRegisters).map(register => register.open);
            const allOpen = states.every(Boolean);
            const allClosed = states.every(open => !open);
            const anyOpen = states.some(Boolean);
            const openButton = document.getElementById('openAllRegistersButton');
            const closeButton = document.getElementById('closeAllRegistersButton');
            const actionStatus = document.getElementById('allRegistersActionStatus');
            if (!openButton || !closeButton || !actionStatus) return;
            openButton.disabled = !secureRegistersLoaded || !registerManagerReady || !isAdmin() || !allClosed;
            closeButton.disabled = !secureRegistersLoaded || !registerManagerReady || !isAdmin() || !anyOpen;
            actionStatus.textContent = !secureRegistersLoaded
                ? 'Consultando estado de las cajas…'
                : allOpen
                    ? 'Las tres cajas están abiertas.'
                    : allClosed
                        ? 'Las tres cajas están cerradas.'
                        : 'Estado parcial: “Cerrar las 3 cajas” cerrará en una sola operación todas las cajas que sigan abiertas.';
        }

        async function openRegisterManager() {
            const panel = document.getElementById('registerManager');
            panel.classList.remove('hidden');
            const inputs = { cash: 'openingCashInput', transfer: 'openingTransferInput', card: 'openingCardInput' };
            const countedInputs = ['countedCashInput', 'countedTransferInput', 'countedCardInput'];
            registerManagerReady = false;
            secureRegistersLoaded = false;
            renderSecureRegisterStatus();
            Object.values(inputs).forEach(id => { document.getElementById(id).disabled = true; });
            countedInputs.forEach(id => { document.getElementById(id).value = ''; });
            try {
                if (!(await refreshSecureRegisters())) throw new Error('El estado de las cajas cambió. Vuelve a abrir la gestión.');
                Object.entries(inputs).forEach(([medium, id]) => {
                    if (!secureRegisters[medium].open) document.getElementById(id).value = String(secureRegisters[medium].balanceCents / 100);
                });
                registerManagerReady = true;
                renderSecureRegisterStatus();
            } catch (error) {
                console.error('No se pudo consultar el estado de las cajas:', error);
                showToast('No se pudo consultar el estado de las cajas. Intenta nuevamente.');
            } finally {
                Object.values(inputs).forEach(id => { document.getElementById(id).disabled = false; });
            }
        }

        function closeRegisterManager() {
            registerManagerReady = false;
            document.getElementById('registerManager').classList.add('hidden');
        }

        function renderCashRegister() {
            const today = cashRegisterDate();
            const todaySales = SALES.filter(sale => sale.date.includes(today) && sale.status !== 'Anulada' && sale.status !== 'Pendiente de emisión' && sale.paymentMethod !== 'Cuenta corriente');
            const totals = summarizePayments(todaySales);
            renderSecureRegisterStatus();
            document.getElementById('cashRegisterSummary').innerHTML = `
                <p class="text-slate-500">Resumen orientativo de ventas de hoy, sin descontar devoluciones ni incluir cobros de deudas o pagos a proveedores. Para el saldo real, consulta el estado de cada caja.</p>
                <div class="bg-slate-50 rounded-xl p-3"><span class="block text-slate-500">Efectivo</span><strong class="text-slate-900">$${totals.cash.toLocaleString('es-AR')}</strong></div>
                <div class="bg-slate-50 rounded-xl p-3"><span class="block text-slate-500">Transferencias</span><strong class="text-slate-900">$${totals.transfer.toLocaleString('es-AR')}</strong></div>
                <div class="bg-slate-50 rounded-xl p-3"><span class="block text-slate-500">Tarjetas (neto estimado)</span><strong class="text-slate-900">$${totals.card.toLocaleString('es-AR')}</strong></div>
                ${totals.cardUnknownNet ? `<div class="bg-amber-50 rounded-xl p-3"><span class="block text-amber-700">Tarjetas sin comisiones registradas (bruto)</span><strong class="text-amber-900">$${totals.cardUnknownNet.toLocaleString('es-AR')}</strong></div>` : ''}
                ${totals.unclassified ? `<div class="bg-amber-50 rounded-xl p-3"><span class="block text-amber-700">Efectivo / transferencia sin discriminar</span><strong class="text-amber-900">$${totals.unclassified.toLocaleString('es-AR')}</strong></div>` : ''}
                ${secureRegistersLoaded ? `<div class="bg-emerald-50 rounded-xl p-3"><span class="block text-emerald-700">Último saldo de efectivo en caja segura</span><strong class="text-emerald-800">$${(secureRegisters.cash.balanceCents / 100).toLocaleString('es-AR')}</strong></div>` : ''}
            `;
        }

        function parseRegisterAmounts(inputIds, message, requiredMediums = Object.keys(inputIds)) {
            const amounts = {};
            for (const medium of requiredMediums) {
                const inputId = inputIds[medium];
                const rawValue = document.getElementById(inputId).value.trim();
                const value = Number(rawValue);
                if (rawValue === '' || !Number.isFinite(value) || value < 0 || !Number.isSafeInteger(Math.round(value * 100))) {
                    showToast(message);
                    return null;
                }
                amounts[medium] = Math.round(value * 100);
            }
            return amounts;
        }

        async function openAllSecureRegisters() {
            if (!requireAdmin()) return;
            if (!secureRegistersLoaded || !registerManagerReady) return showToast('Actualiza la gestión de cajas antes de continuar.');
            const inputIds = { cash: 'openingCashInput', transfer: 'openingTransferInput', card: 'openingCardInput' };
            const openingCentsByMedium = parseRegisterAmounts(inputIds, 'Ingresa un saldo inicial válido para cada caja.');
            if (!openingCentsByMedium) return;
            try {
                const expectedBalancesCentsByMedium = Object.fromEntries(
                    Object.entries(secureRegisters).map(([medium, register]) => [medium, register.balanceCents])
                );
                await callSecureFunction('openAllRegisters', { openingCentsByMedium, expectedBalancesCentsByMedium });
                try {
                    if (!(await refreshSecureRegisters())) throw new Error('El estado de las cajas cambió durante la consulta.');
                } catch (error) {
                    registerManagerReady = false;
                    console.error('Las cajas se abrieron, pero no se pudo refrescar su estado:', error);
                    renderCashRegister();
                    showToast('Las tres cajas se abrieron, pero no se pudo refrescar el saldo.');
                    return;
                }
                renderCashRegister();
                showToast('Las tres cajas se abrieron correctamente.');
            } catch (error) {
                console.error('No se pudieron abrir las tres cajas:', error);
                registerManagerReady = false;
                try {
                    await refreshSecureRegisters();
                } catch (refreshError) {
                    console.error('No se pudo verificar el estado de las cajas tras el error:', refreshError);
                }
                renderCashRegister();
                showToast(error.message || 'No se pudieron abrir las tres cajas.');
            }
        }

        async function closeAllSecureRegisters() {
            if (!requireAdmin()) return;
            if (!secureRegistersLoaded || !registerManagerReady) return showToast('Actualiza la gestión de cajas antes de continuar.');
            const inputIds = { cash: 'countedCashInput', transfer: 'countedTransferInput', card: 'countedCardInput' };
            const openMediums = Object.keys(inputIds).filter(medium => secureRegisters[medium]?.open);
            const countedCentsByMedium = parseRegisterAmounts(
                inputIds,
                'Ingresa el saldo contado válido de cada caja abierta.',
                openMediums
            );
            if (!countedCentsByMedium) return;
            try {
                const result = await callSecureFunction('closeAllRegisters', { countedCentsByMedium });
                try {
                    if (!(await refreshSecureRegisters())) throw new Error('El estado de las cajas cambió durante la consulta.');
                } catch (error) {
                    registerManagerReady = false;
                    console.error('Las cajas se cerraron, pero no se pudo refrescar su estado:', error);
                    renderCashRegister();
                    showToast('Las tres cajas se cerraron, pero no se pudo refrescar el estado.');
                    return;
                }
                const openingInputs = { cash: 'openingCashInput', transfer: 'openingTransferInput', card: 'openingCardInput' };
                Object.entries(openingInputs).forEach(([medium, id]) => {
                    if (!secureRegisters[medium].open) document.getElementById(id).value = String(secureRegisters[medium].balanceCents / 100);
                });
                renderCashRegister();
                const differences = Object.entries(result.differences)
                    .map(([medium, cents]) => `${medium}: $${(cents / 100).toLocaleString('es-AR')}`)
                    .join(' · ');
                showToast(`Cajas cerradas: ${result.closedMedia.join(', ')}. Diferencias: ${differences}`);
            } catch (error) {
                console.error('No se pudieron cerrar las tres cajas:', error);
                registerManagerReady = false;
                try {
                    await refreshSecureRegisters();
                } catch (refreshError) {
                    console.error('No se pudo verificar el estado de las cajas tras el error:', refreshError);
                }
                renderCashRegister();
                showToast(error.message || 'No se pudieron cerrar las tres cajas.');
            }
        }

        /* SALES HISTORY TABLE */
        function renderSalesTable() {
            const body = document.getElementById('salesTableBody');

            if (SALES.length === 0) {
                body.innerHTML = `<tr><td colspan="6" class="p-8 text-center text-slate-400">Aún no hay ventas registradas en el sistema.</td></tr>`;
                return;
            }

            body.innerHTML = SALES.map(sale => `
                <tr class="hover:bg-slate-50 transition ${sale.status === 'Anulada' ? 'opacity-50 bg-red-50' : sale.status === 'Pendiente de emisión' ? 'bg-amber-50' : ''}">
                    <td class="p-3.5">
                        <span class="font-bold text-slate-900 block font-mono-num break-all">${getTicketLabel(sale)}</span>
                        <span class="text-[10px] text-slate-400">${sale.date}</span>
                    </td>
                    <td class="p-3.5 font-medium text-slate-800">
                        ${getSaleCustomerName(sale)}
                        ${sale.customerPhone !== '-' ? `<span class="block text-[10px] text-slate-400">${sale.customerPhone}</span>` : ''}
                    </td>
                    <td class="p-3.5">
                        <div class="text-xs space-y-0.5">
                            ${sale.items.map(i => `<div class="text-slate-700">${i.quantity}x ${i.title}</div>`).join('')}
                        </div>
                    </td>
                    <td class="p-3.5 font-semibold text-slate-700">${sale.paymentMethod}</td>
                    <td class="p-3.5 font-bold font-mono-num ${sale.status === 'Anulada' ? 'text-red-600 line-through' : 'text-emerald-600'}">$${sale.total.toLocaleString('es-AR')} ${sale.status === 'Anulada' ? '<span class="block text-[10px] no-underline">ANULADA</span>' : sale.status === 'Pendiente de emisión' ? '<span class="block text-[10px] text-amber-700 no-underline">PENDIENTE</span>' : sale.paymentMethod === 'Cuenta corriente' ? '<span class="block text-[10px] text-slate-500 no-underline">A CUENTA</span>' : ''}</td>
                    <td class="p-3.5 text-center">
                        <button onclick="reprintReceipt('${sale.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold" title="Ver Comprobante">
                            <i class="fa-solid fa-receipt"></i>
                        </button>
                        ${isAdmin() && sale.status === 'Confirmada' && sale.backendTicketId ? `<button onclick="openEditSale('${sale.id}')" class="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-700 text-xs" title="Corregir venta"><i class="fa-solid fa-pen"></i></button>` : ''}
                        ${isAdmin() && sale.status === 'Confirmada' && sale.backendTicketId && sale.paymentMethod !== 'Cuenta corriente' ? `<button onclick="openReturnEntry('${sale.id}')" class="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs" title="Registrar devolución"><i class="fa-solid fa-rotate-left"></i></button>` : ''}
                        ${isAdmin() && sale.status !== 'Anulada' && !sale.backendTicketId && !sale.backendSubmissionStarted ? `<button onclick="cancelSale('${sale.id}')" class="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs" title="Anular venta"><i class="fa-solid fa-ban"></i></button>` : ''}
                        ${isAdmin() && !sale.backendTicketId ? `<button onclick="deleteSale('${sale.id}')" class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 text-xs" title="Eliminar venta"><i class="fa-solid fa-trash"></i></button>` : ''}
                    </td>
                </tr>
            `).join('');
        }

        function editSalePendingKey() {
            return `bestore_sale_edit_${firebase.auth().currentUser.uid}`;
        }

        async function openEditSale(saleId) {
            if (!requireAdmin()) return;
            if (pendingSaleId || posState.ticket.length) {
                showToast('Finaliza o cancela el ticket actual antes de corregir una venta.');
                return;
            }
            const sale = SALES.find(entry => entry.id === saleId);
            if (!sale?.backendTicketId) return;
            const message = document.getElementById('editSaleMessage');
            message.textContent = '';
            try {
                const pending = localStorage.getItem(editSalePendingKey());
                if (pending) {
                    editableSale = { pending: JSON.parse(pending) };
                    document.getElementById('editSaleLines').innerHTML = '';
                    message.textContent = 'Hay una corrección con resultado pendiente. Reintenta la misma operación antes de iniciar otra.';
                    document.getElementById('editSaleSubmit').textContent = 'Reintentar corrección';
                } else {
                    const [details, inventory] = await Promise.all([
                        callSecureFunction('getEditableSale', { ticketId: sale.backendTicketId }),
                        callSecureFunction('listInventory')
                    ]);
                    editableSale = details;
                    editSaleInventory = inventory.filter(item => item.active || details.items.some(line => line.id === item.id));
                    document.getElementById('editSaleLines').innerHTML = '';
                    details.items.forEach(item => addEditSaleLine(item));
                    ['Cash', 'Transfer', 'Card'].forEach((name, index) => {
                        const key = ['cashCents', 'transferCents', 'cardBaseCents'][index];
                        document.getElementById(`editSale${name}`).value = details.payment[key] / 100;
                    });
                    const plan = document.getElementById('editSalePlan');
                    plan.innerHTML = Object.entries(CARD_PLANS).map(([id, entry]) => `<option value="${id}">${escapeReceiptText(entry.label)}</option>`).join('');
                    const planId = Object.keys(CARD_PLANS).find(id => CARD_PLANS[id].label === details.payment.cardPlan);
                    if (details.payment.cardBaseCents && !planId) throw new Error('El plan de tarjeta de la venta no es válido.');
                    if (planId) plan.value = planId;
                    document.getElementById('editSaleReason').value = '';
                    document.getElementById('editSaleSubmit').textContent = 'Guardar corrección';
                }
                document.getElementById('editSaleModal').classList.remove('hidden');
            } catch (error) {
                console.error('No se pudo cargar la venta para corregir:', error);
                const code = String(error.code || '').replace(/^functions\//, '');
                showToast(['internal', 'not-found', 'unavailable'].includes(code) && (!error.message || /^(internal|not found|unavailable)$/i.test(error.message.trim()))
                    ? 'No se pudo cargar la venta. Verifica la conexión y que las funciones de corrección estén publicadas.'
                    : error.message || 'No se pudo cargar la venta.');
            }
        }

        function closeEditSale() {
            if (!editSaleSubmitting) document.getElementById('editSaleModal').classList.add('hidden');
        }

        function addEditSaleLine(item = null) {
            if (!editableSale || editableSale.pending) return;
            const row = document.createElement('div');
            row.className = 'grid grid-cols-1 sm:grid-cols-12 gap-2';
            const historicalOption = item && !editSaleInventory.some(entry => entry.id === item.id)
                ? `<option value="${escapeReceiptText(item.id)}">${escapeReceiptText(item.name)} (${escapeReceiptText(item.id)}) · Eliminado del catálogo</option>`
                : '';
            const options = historicalOption + editSaleInventory.map(entry => `<option value="${escapeReceiptText(entry.id)}">${escapeReceiptText(entry.name)} (${escapeReceiptText(entry.id)})</option>`).join('');
            row.innerHTML = `<select class="edit-item sm:col-span-6 border rounded-lg p-2 text-xs">${options}</select>
                <input class="edit-quantity sm:col-span-2 border rounded-lg p-2 text-xs" type="number" min="1" step="1" aria-label="Cantidad">
                <input class="edit-price sm:col-span-3 border rounded-lg p-2 text-xs" type="number" min="0" step="0.01" aria-label="Precio unitario">
                <button type="button" class="sm:col-span-1 text-red-700" aria-label="Quitar producto">✕</button>`;
            const select = row.querySelector('.edit-item');
            const price = row.querySelector('.edit-price');
            const setCatalogPrice = () => {
                const entry = editSaleInventory.find(product => product.id === select.value);
                price.value = entry ? entry.priceCents / 100 : '';
            };
            select.addEventListener('change', setCatalogPrice);
            row.querySelector('button').addEventListener('click', () => row.remove());
            if (item) select.value = item.id;
            row.querySelector('.edit-quantity').value = item?.quantity || 1;
            if (item) price.value = item.unitPriceCents / 100;
            else setCatalogPrice();
            document.getElementById('editSaleLines').appendChild(row);
        }

        async function submitEditSale() {
            if (!requireAdmin() || !editableSale || editSaleSubmitting) return;
            const message = document.getElementById('editSaleMessage');
            let request = editableSale.pending;
            try {
                if (!request) {
                    const cents = value => {
                        const text = String(value).trim();
                        if (!/^\d+(?:\.\d{1,2})?$/.test(text)) throw new Error('Ingresa importes válidos con hasta dos decimales.');
                        const [whole, fraction = ''] = text.split('.');
                        const result = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
                        if (!Number.isSafeInteger(result)) throw new Error('El importe es demasiado grande.');
                        return result;
                    };
                    const items = [...document.querySelectorAll('#editSaleLines > div')].map(row => ({
                        id: row.querySelector('.edit-item').value,
                        quantity: Number(row.querySelector('.edit-quantity').value),
                        priceCents: cents(row.querySelector('.edit-price').value)
                    }));
                    const payment = {
                        cashCents: cents(document.getElementById('editSaleCash').value),
                        transferCents: cents(document.getElementById('editSaleTransfer').value),
                        cardBaseCents: cents(document.getElementById('editSaleCard').value),
                        cardPlan: document.getElementById('editSalePlan').value
                    };
                    request = { ticketId: editableSale.ticketId, revision: editableSale.revision, operationId: createOperationId(),
                        reason: document.getElementById('editSaleReason').value.trim(), items, payment };
                    if (!request.reason) throw new Error('Indica el motivo de la corrección.');
                    localStorage.setItem(editSalePendingKey(), JSON.stringify(request));
                    editableSale = { pending: request };
                }
                editSaleSubmitting = true;
                document.getElementById('editSaleSubmit').disabled = true;
                await callSecureFunction('editSale', request);
                localStorage.removeItem(editSalePendingKey());
                window.location.reload();
            } catch (error) {
                console.error('No se pudo corregir la venta:', error);
                if (request && ['functions/invalid-argument', 'functions/failed-precondition', 'functions/already-exists', 'functions/not-found'].includes(error.code)) {
                    localStorage.removeItem(editSalePendingKey());
                    editableSale = null;
                    message.textContent = `${error.message} Cierra y vuelve a cargar la venta.`;
                } else {
                    message.textContent = error.message || 'No se pudo verificar la corrección. Reintenta la misma operación.';
                    if (editableSale?.pending) document.getElementById('editSaleSubmit').textContent = 'Reintentar corrección';
                }
            } finally {
                editSaleSubmitting = false;
                document.getElementById('editSaleSubmit').disabled = false;
            }
        }

        async function cancelSale(saleId) {
            if (!requireAdmin()) return;
            const sale = SALES.find(item => item.id === saleId);
            if (!sale || sale.status === 'Anulada') return;
            if (sale.backendTicketId) {
                showToast('Esta venta está registrada en el backend seguro. Gestiona una devolución desde el flujo de devoluciones.');
                return;
            }
            if (sale.status === 'Pendiente de emisión') {
                if ((pendingSaleId && pendingSaleId !== sale.id) || (!pendingSaleId && posState.ticket.length)) {
                    showToast('Termina o cancela el ticket actual antes de gestionar otro comprobante.');
                    return;
                }
                pendingSaleId = sale.id;
                await cancelPendingSale();
                return;
            }
            sale.items.forEach(item => {
                if (item.type === 'acc') {
                    const product = PRODUCTS.find(productItem => productItem.id === item.id);
                    if (product) product.stock += item.quantity;
                } else if (item.type === 'phone') {
                    const phone = PHONES.find(phoneItem => phoneItem.id === item.id);
                    if (phone) phone.status = 'En Stock';
                }
            });
            sale.status = 'Anulada';
            if (sale.paymentMethod === 'Cuenta corriente') {
                const client = CLIENTS.find(item => item.name.toLowerCase() === sale.customerName.toLowerCase());
                if (client) client.accountBalance = Math.max(0, (client.accountBalance || 0) - sale.total);
            }
            await saveLocalState();
            renderSalesTable();
            renderDashboard();
            refreshSalesSummary();
            renderAccTable();
            renderPhonesTable();
            renderPOSItemsGrid();
            showToast('Venta anulada. Se conserva en el historial.');
        }

        async function deleteSale(saleId) {
            if (!requireAdmin()) return;
            const sale = SALES.find(item => item.id === saleId);
            if (sale?.status === 'Pendiente de emisión') {
                showToast('Abre el comprobante pendiente y cancela la venta antes de eliminarlo.');
                return;
            }
            if (sale?.backendTicketId) {
                showToast('No se puede eliminar del historial una venta registrada en el backend seguro.');
                return;
            }
            SALES = SALES.filter(item => item.id !== saleId);
            await saveLocalState();
            renderSalesTable();
            renderDashboard();
            refreshSalesSummary();
            showToast('Venta eliminada del historial.');
        }

        function reprintReceipt(saleId) {
            const sale = SALES.find(s => s.id === saleId);
            if (sale) {
                if (sale.status === 'Pendiente de emisión') {
                    if ((pendingSaleId && pendingSaleId !== sale.id) || (!pendingSaleId && posState.ticket.length)) {
                        showToast('Termina o cancela el ticket actual antes de abrir otro comprobante.');
                        return;
                    }
                    pendingSaleId = sale.id;
                    posOperationInProgress = true;
                    const checkoutButton = document.getElementById('posCheckoutButton');
                    checkoutButton.disabled = true;
                }
                openReceiptModal(sale);
            }
        }

        function renderReceiptCustomerInfo(sale) {
            document.getElementById('receiptCustomerInfo').innerHTML = `
                <div><strong>Cliente:</strong> ${getSaleCustomerName(sale)}</div>
                <div><strong>Vendedor:</strong> ${escapeReceiptText(getSaleSellerName(sale))}</div>
                ${sale.customerPhone && sale.customerPhone !== '-' ? `<div><strong>Teléfono:</strong> ${sale.customerPhone}</div>` : ''}
                <div><strong>Forma de pago:</strong> ${sale.paymentMethod}</div>
                ${sale.cardPlan ? `<div><strong>Plan de tarjeta:</strong> ${sale.cardPlan}</div>` : ''}
                ${sale.paymentVersion === 2 && sale.paymentMethod === 'Pago mixto' ? `<div><strong>Efectivo:</strong> $${sale.paymentBreakdown.cash.toLocaleString('es-AR')} · <strong>Transferencia:</strong> $${sale.paymentBreakdown.transfer.toLocaleString('es-AR')} · <strong>Tarjeta:</strong> $${sale.paymentBreakdown.card.toLocaleString('es-AR')}</div>` : ''}
            `;
        }

        function openReceiptModal(sale) {
            lastCreatedSale = sale;
            document.getElementById('receiptDate').textContent = `Fecha: ${sale.date} | ${getTicketLabel(sale)}`;
            renderReceiptCustomerInfo(sale);

            document.getElementById('receiptItemsList').innerHTML = sale.items.map(i => `
                <div class="flex justify-between text-slate-800">
                    <span>${i.quantity}x ${i.title}</span>
                    <span>$${(i.price * i.quantity).toLocaleString('es-AR')}</span>
                </div>
            `).join('');

            let totalsHTML = `<div>Subtotal: $${sale.subtotal.toLocaleString('es-AR')}</div>`;
            if (sale.surcharge > 0) totalsHTML += `<div class="text-amber-700">Recargo tarjeta: +$${sale.surcharge.toLocaleString('es-AR')}</div>`;
            if (sale.canjeDeduction > 0) totalsHTML += `<div class="text-amber-700">Plan Canje: -$${sale.canjeDeduction.toLocaleString('es-AR')}</div>`;
            totalsHTML += `<div class="text-sm font-black pt-1 border-t border-slate-300">TOTAL: $${sale.total.toLocaleString('es-AR')}</div>`;
            if (sale.paymentMethod === 'Cuenta corriente' && sale.backendPayment) {
                const paid = (sale.backendPayment.cashCents + sale.backendPayment.transferCents + sale.backendPayment.cardBaseCents) / 100;
                totalsHTML += `<div>Pago inicial (base): $${paid.toLocaleString('es-AR')}</div><div>Saldo inicial: $${Math.max(0, sale.subtotal - paid).toLocaleString('es-AR')}</div><div>Consulta el saldo actualizado en Deudas de clientes.</div>`;
            }

            document.getElementById('receiptTotals').innerHTML = totalsHTML;
            const pending = sale.status === 'Pendiente de emisión';
            document.getElementById('cancelPendingSaleBtn').classList.toggle('hidden', !pending || sale.backendSubmissionStarted);
            document.getElementById('retryPendingSaleBtn').classList.toggle('hidden', !pending);
            document.getElementById('printReceiptBtn').classList.toggle('hidden', pending);
            document.getElementById('downloadReceiptBtn').classList.toggle('hidden', pending);
            document.getElementById('receiptModal').classList.remove('hidden');
            recoverReceiptSeller(sale);
        }

        function closeReceiptModal() {
            if (pendingSaleId) {
                const sale = SALES.find(item => item.id === pendingSaleId);
                if (sale?.backendSubmissionStarted) {
                    showToast('La venta ya se envió al backend. Reintenta para confirmar el resultado antes de cerrarla.');
                    return;
                }
                cancelPendingSale();
                return;
            }
            document.getElementById('receiptModal').classList.add('hidden');
        }

        async function finalizePendingSale() {
            if (saleFinalizationInProgress) return false;
            saleFinalizationInProgress = true;
            document.getElementById('retryPendingSaleBtn').disabled = true;
            try {
                return await submitPendingSale();
            } finally {
                saleFinalizationInProgress = false;
                document.getElementById('retryPendingSaleBtn').disabled = false;
            }
        }

        async function submitPendingSale() {
            const sale = SALES.find(item => item.id === pendingSaleId);
            if (!sale || sale.status !== 'Pendiente de emisión' || posOperationInProgress === false) return;
            if (!sale.backendOperationId || !sale.backendPayment) {
                showToast('Este comprobante pendiente es anterior a la integración segura. Cancélalo y registra nuevamente la venta.');
                openReceiptModal(sale);
                return false;
            }
            const request = {
                operationId: sale.backendOperationId,
                items: sale.items.map(item => ({ id: item.id, quantity: item.quantity, ...(item.quoteId ? { quoteId: item.quoteId } : {}) })),
                customerName: sale.customerName,
                payment: sale.backendPayment,
                ...(sale.paymentMethod === 'Cuenta corriente' ? { account: true } : {})
            };
            let backendCommitted = false;
            sale.backendSubmissionStarted = true;
            if (!persistTicketDraft()) {
                sale.backendSubmissionStarted = false;
                openReceiptModal(sale);
                return false;
            }
            try {
                const result = await callSecureFunction('recordSale', request);
                backendCommitted = true;
                if (!result || typeof result.ticketId !== 'string' || !Number.isSafeInteger(result.ticketNumber) || result.ticketNumber <= 0 || !Array.isArray(result.items) ||
                    !Number.isSafeInteger(result.subtotalCents) || !Number.isSafeInteger(result.totalCents) || !result.payment) {
                    throw new Error('El backend confirmó la venta con una respuesta inválida. Reintenta para recuperar el mismo ticket.');
                }
                const resultItemIds = result.items.map(item => item.id);
                const paymentValues = [
                    result.payment.cashCents,
                    result.payment.transferCents,
                    result.payment.cardBaseCents,
                    result.payment.cardTotalCents,
                    result.payment.cardNetCents
                ];
                if (result.items.length !== sale.items.length || new Set(resultItemIds).size !== sale.items.length ||
                    result.items.some(item => typeof item.name !== 'string' || !item.name ||
                        !Number.isSafeInteger(item.unitPriceCents) || !Number.isSafeInteger(item.stockAfter) || item.stockAfter < 0) ||
                    paymentValues.some(value => !Number.isSafeInteger(value) || value < 0)) {
                    throw new Error('El backend confirmó la venta con un detalle inválido. Reintenta para recuperar el mismo ticket.');
                }
                if (sale.items.some(item => !resultItemIds.includes(item.id))) {
                    throw new Error('El backend confirmó la venta con un detalle que no coincide. Reintenta para recuperar el mismo ticket.');
                }

                sale.id = result.ticketId;
                pendingSaleId = result.ticketId;
                sale.backendTicketId = result.ticketId;
                sale.ticketNumber = result.ticketNumber;
                sale.sellerName = result.sellerName || currentUserProfile?.nick?.trim() || 'No registrado';
                sale.items = sale.items.map(item => {
                    const saved = result.items.find(entry => entry.id === item.id);
                    if (!saved) throw new Error('El backend devolvió un detalle de venta incompleto.');
                    if (item.type === 'acc') {
                        const product = PRODUCTS.find(entry => entry.id === item.id);
                        if (product) {
                            product.stock = saved.stockAfter;
                            product.status = product.stock > 0 ? 'Activo' : 'Anulado';
                        }
                    } else {
                        const phone = PHONES.find(entry => entry.id === item.id);
                        if (phone) phone.status = saved.stockAfter > 0 ? 'En Stock' : 'Vendido';
                    }
                    return {
                        ...item,
                        title: saved.name,
                        price: saved.unitPriceCents / 100
                    };
                });
                sale.subtotal = result.subtotalCents / 100;
                sale.total = result.totalCents / 100;
                sale.surcharge = Math.max(0, sale.total - sale.subtotal);
                sale.paymentBreakdown = {
                    cash: result.payment.cashCents / 100,
                    transfer: result.payment.transferCents / 100,
                    card: result.payment.cardTotalCents / 100
                };
                sale.cardPlan = result.payment.cardPlan || '';
                sale.cardCommission = Math.max(0, result.payment.cardTotalCents - result.payment.cardNetCents) / 100;
                sale.cardCommissionVat = 0;
                sale.status = 'Confirmada';
                await saveLocalState({ throwOnRemoteError: true });
            } catch (error) {
                const code = (error.code || '').replace(/^functions\//, '');
                if (!backendCommitted && ['unauthenticated', 'permission-denied', 'invalid-argument', 'failed-precondition', 'not-found', 'already-exists'].includes(code)) {
                    sale.backendSubmissionStarted = false;
                }
                sale.status = 'Pendiente de emisión';
                pendingSaleId = sale.id;
                persistTicketDraft();
                try {
                    await saveLocalState();
                } catch (saveError) {
                    console.error('No se pudo persistir el estado pendiente de la venta:', saveError);
                }
                console.error('No se pudo finalizar la venta segura:', error);
                openReceiptModal(sale);
                showToast(error.message || 'No se pudo confirmar la venta en el backend seguro. Reintenta antes de cancelarla.');
                return false;
            }

            try {
                await refreshSecureRegisters();
            } catch (error) {
                console.error('La venta quedó confirmada, pero no se pudo actualizar el estado visible de las cajas:', error);
                showToast('Venta confirmada; no se pudo refrescar el saldo de las cajas.');
            }
            pendingSaleId = null;
            posState.ticket = [];
            persistTicketDraft();
            document.getElementById('posCanjeDeduction').value = '';
            document.getElementById('posCustomerName').value = '';
            document.getElementById('posCustomerPhone').value = '';
            document.getElementById('mixedCashAmount').value = '';
            document.getElementById('mixedTransferAmount').value = '';
            document.getElementById('mixedCardAmount').value = '';
            document.getElementById('accountCashAmount').value = '';
            document.getElementById('accountTransferAmount').value = '';
            document.getElementById('accountCardAmount').value = '';
            posState.phoneConditionFilter = 'ALL';
            posOperationInProgress = false;
            const checkoutButton = document.getElementById('posCheckoutButton');
            checkoutButton.disabled = false;
            checkoutButton.innerHTML = '<i class="fa-solid fa-check-circle"></i><span>Finalizar venta</span>';
            renderPOSTicket();
            renderDashboard();
            refreshSalesSummary();
            refreshCustomerDebts();
            renderAccTable();
            renderPhonesTable();
            renderPOSItemsGrid();
            renderSalesTable();
            renderCashRegister();
            openReceiptModal(sale);
            showToast('Venta confirmada y stock actualizado.');
            return true;
        }

        async function cancelPendingSale() {
            if (posQuoteInProgress || saleFinalizationInProgress) return;
            const sale = SALES.find(item => item.id === pendingSaleId);
            if (!sale || sale.status !== 'Pendiente de emisión') return;
            if (sale.backendSubmissionStarted) {
                showToast('No se puede cancelar mientras el backend puede haber registrado la venta. Reintenta primero.');
                return;
            }
            if (!await cancelTicketQuotes(sale.items)) return;
            sale.items.forEach(item => releasePOSItem(item.id, item.type, item.quantity));
            const client = CLIENTS.find(item => item.name.toLowerCase() === sale.customerName.toLowerCase());
            if (client) {
                client.purchaseCount = Math.max(0, (client.purchaseCount || 1) - 1);
            }
            SALES = SALES.filter(item => item.id !== sale.id);
            pendingSaleId = null;
            posState.ticket = [];
            persistTicketDraft();
            posOperationInProgress = false;
            const checkoutButton = document.getElementById('posCheckoutButton');
            checkoutButton.disabled = false;
            checkoutButton.innerHTML = '<i class="fa-solid fa-check-circle"></i><span>Finalizar venta</span>';
            await saveLocalState();
            renderPOSTicket();
            renderDashboard();
            renderAccTable();
            renderPhonesTable();
            renderPOSItemsGrid();
            renderSalesTable();
            document.getElementById('receiptModal').classList.add('hidden');
            showToast('Venta cancelada. Se restauró el stock reservado.');
        }

        function printReceipt() {
            if (!lastCreatedSale || lastCreatedSale.status === 'Pendiente de emisión') {
                showToast('Finaliza la venta antes de imprimir el comprobante.');
                return;
            }
            if (!getTicketNumber(lastCreatedSale)) {
                showToast('El ticket aún no tiene número. Inicia sesión nuevamente para reintentar.');
                return;
            }
            if (receiptSellerRequests.has(lastCreatedSale.backendTicketId)) {
                showToast('Espera a que termine la consulta del vendedor.');
                return;
            }
            const title = document.title;
            document.title = `Ticket-BS-${getTicketNumber(lastCreatedSale)}`;
            try {
                window.print();
            } finally {
                document.title = title;
            }
        }

        function downloadReceiptPdf() {
            const sale = lastCreatedSale;
            if (!sale || sale.status === 'Pendiente de emisión') {
                showToast('Finaliza la venta antes de guardar el comprobante.');
                return;
            }
            if (!getTicketNumber(sale)) {
                showToast('El ticket aún no tiene número. Inicia sesión nuevamente para reintentar.');
                return;
            }
            if (receiptSellerRequests.has(sale.backendTicketId)) {
                showToast('Espera a que termine la consulta del vendedor.');
                return;
            }
            try {
                if (!window.jspdf?.jsPDF) throw new Error('No se cargó la biblioteca PDF.');
                const pdf = new window.jspdf.jsPDF();
                let y = 20;
                const addLine = (text, bold = false) => {
                    pdf.setFont('helvetica', bold ? 'bold' : 'normal');
                    const lines = pdf.splitTextToSize(text, 180);
                    for (const line of lines) {
                        if (y > 275) {
                            pdf.addPage();
                            y = 20;
                        }
                        pdf.text(line, 15, y);
                        y += 6;
                    }
                };
                const moneyText = amount => `$${amount.toLocaleString('es-AR')}`;
                pdf.setFontSize(11);
                addLine('BE STORE - COMPROBANTE DE VENTA', true);
                addLine('Mobile & Tech Accessories | Instagram: @bestoreok');
                addLine('Teléfono de BE STORE: 2302217040');
                addLine(`Fecha: ${sale.date}`);
                addLine(getTicketLabel(sale), true);
                addLine(`Cliente: ${getSaleCustomerName(sale)}`);
                addLine(`Vendedor: ${getSaleSellerName(sale)}`);
                if (sale.customerPhone && sale.customerPhone !== '-') addLine(`Teléfono: ${sale.customerPhone}`);
                addLine(`Forma de pago: ${sale.paymentMethod}`);
                if (sale.cardPlan) addLine(`Plan de tarjeta: ${sale.cardPlan}`);
                if (sale.paymentVersion === 2 && sale.paymentMethod === 'Pago mixto') {
                    addLine(`Efectivo: ${moneyText(sale.paymentBreakdown.cash)} | Transferencia: ${moneyText(sale.paymentBreakdown.transfer)} | Tarjeta: ${moneyText(sale.paymentBreakdown.card)}`);
                }
                y += 4;
                sale.items.forEach(item => addLine(`${item.quantity}x ${item.title} - ${moneyText(item.price * item.quantity)}`));
                y += 4;
                addLine(`Subtotal: ${moneyText(sale.subtotal)}`);
                if (sale.surcharge > 0) addLine(`Recargo tarjeta: +${moneyText(sale.surcharge)}`);
                if (sale.canjeDeduction > 0) addLine(`Plan Canje: -${moneyText(sale.canjeDeduction)}`);
                addLine(`TOTAL: ${moneyText(sale.total)}`, true);
                if (sale.paymentMethod === 'Cuenta corriente' && sale.backendPayment) {
                    const paid = (sale.backendPayment.cashCents + sale.backendPayment.transferCents + sale.backendPayment.cardBaseCents) / 100;
                    addLine(`Pago inicial (base): ${moneyText(paid)}`);
                    addLine(`Saldo inicial: ${moneyText(Math.max(0, sale.subtotal - paid))}`);
                    addLine('Consultar saldo actualizado en Deudas de clientes.');
                }
                y += 4;
                addLine('¡Muchas gracias por tu compra en BE STORE!');
                pdf.save(`Ticket-BS-${getTicketNumber(sale)}.pdf`);
            } catch (error) {
                console.error('No se pudo generar el PDF del comprobante:', error);
                showToast('No se pudo guardar el PDF. Verifica tu conexión e inténtalo nuevamente.');
            }
        }

        /* PLAN CANJE ENGINE */
        async function loadIphoneTradeInRates() {
            try {
                const response = await fetch('js/iphone-trade-in-rates.json');
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const data = await response.json();
                if (!Array.isArray(data.rates) || data.rates.length === 0) throw new Error('La tabla no contiene cotizaciones.');
                IPHONE_TRADE_IN_RATES = data.rates;
            } catch (error) {
                console.error('No se pudo cargar la tabla de cotizaciones de iPhone.', error);
                showToast('No se pudo cargar la tabla de cotizaciones de iPhone.');
            }
        }

        function updateCanjeModelOptions() {
            const modelSelect = document.getElementById('canjeModelSelect');
            const currentModel = modelSelect.value;
            modelSelect.innerHTML = '';
            [...new Set(IPHONE_TRADE_IN_RATES.map(rate => rate.model))].forEach(model => {
                const option = document.createElement('option');
                option.value = model;
                option.textContent = model;
                modelSelect.appendChild(option);
            });
            if ([...modelSelect.options].some(option => option.value === currentModel)) modelSelect.value = currentModel;
            modelSelect.onchange = updateCanjeStorageOptions;
            updateCanjeStorageOptions();
        }

        function updateCanjeStorageOptions() {
            const model = document.getElementById('canjeModelSelect').value;
            const storageSelect = document.getElementById('canjeStorageSelect');
            const currentStorage = storageSelect.value;
            storageSelect.innerHTML = '';
            IPHONE_TRADE_IN_RATES
                .filter(rate => rate.model === model)
                .sort((first, second) => first.storageGb - second.storageGb)
                .forEach(rate => {
                    const option = document.createElement('option');
                    option.value = rate.storageGb;
                    option.textContent = `${rate.storageGb} GB`;
                    storageSelect.appendChild(option);
                });
            if ([...storageSelect.options].some(option => option.value === currentStorage)) storageSelect.value = currentStorage;
        }

        function renderCategorySelects() {
            const selects = [document.getElementById('prodCategory'), document.getElementById('accCategoryFilter')];
            selects.forEach(select => {
                if (!select) return;
                const current = select.value;
                select.innerHTML = select.id === 'accCategoryFilter' ? '<option value="ALL">Todas las categorías</option>' : '';
                CATEGORIES.forEach(category => {
                    const option = document.createElement('option');
                    option.value = category.id;
                    option.textContent = category.name;
                    select.appendChild(option);
                });
                if ([...select.options].some(option => option.value === current)) select.value = current;
            });
            updateProductSubcategoryField();
            updateAccessorySubcategoryFilter();
        }

        function getCategoryName(categoryId) {
            return CATEGORIES.find(category => category.id === categoryId)?.name || categoryId;
        }

        function getCaseSubcategoryName(subcategoryId) {
            return CASE_SUBCATEGORIES.find(subcategory => subcategory.id === subcategoryId)?.name || 'Sin especificar';
        }

        function getAccessorySubcategories(categoryId) {
            if (categoryId === 'fundas') return CASE_SUBCATEGORIES;
            if (categoryId === 'proteccion') return PROTECTION_SUBCATEGORIES;
            return [];
        }

        function getAccessorySubcategoryName(categoryId, subcategoryId) {
            return getAccessorySubcategories(categoryId).find(subcategory => subcategory.id === subcategoryId)?.name || 'Sin especificar';
        }

        function normalizeCaseSubcategories() {
            CASE_SUBCATEGORIES = CASE_SUBCATEGORIES.filter(subcategory => subcategory.id !== 'otro');
        }

        function updateProductSubcategoryField() {
            const categoryId = document.getElementById('prodCategory').value;
            const hasSubcategories = getAccessorySubcategories(categoryId).length > 0;
            const field = document.getElementById('prodSubcategoryField');
            const select = document.getElementById('prodSubcategory');
            field.classList.toggle('hidden', !hasSubcategories);
            select.required = hasSubcategories;
            document.getElementById('prodSubcategoryLabel').textContent = categoryId === 'proteccion' ? 'Tipo de vidrio templado *' : 'Tipo de funda *';
            renderAccessorySubcategoryOptions(categoryId);
            if (!hasSubcategories) {
                select.value = '';
                document.getElementById('prodCustomSubcategory').value = '';
            }
            updateCustomCaseSubcategoryField();
        }

        function updateCustomCaseSubcategoryField() {
            const select = document.getElementById('prodSubcategory');
            const input = document.getElementById('prodCustomSubcategory');
            const isCustomType = document.getElementById('prodCategory').value === 'fundas' && select.value === 'otro';
            input.classList.toggle('hidden', !isCustomType);
            input.required = isCustomType;
            if (!isCustomType) input.value = '';
        }

        function saveCustomCaseSubcategory(name) {
            const normalizedName = name.trim();
            const existing = CASE_SUBCATEGORIES.find(subcategory => subcategory.name.toLowerCase() === normalizedName.toLowerCase());
            if (existing) return existing.id;

            const baseId = normalizedName.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'tipo-funda';
            let id = baseId;
            let suffix = 2;
            while (CASE_SUBCATEGORIES.some(subcategory => subcategory.id === id)) id = `${baseId}-${suffix++}`;
            CASE_SUBCATEGORIES.push({ id, name: normalizedName });
            return id;
        }

        function updateAccessorySubcategoryFilter() {
            const categoryFilter = document.getElementById('accCategoryFilter');
            const subcategoryFilter = document.getElementById('accSubcategoryFilter');
            const current = subcategoryFilter.value;
            const subcategories = getAccessorySubcategories(categoryFilter.value);
            const hasSubcategories = subcategories.length > 0;
            subcategoryFilter.innerHTML = '<option value="ALL">Todos los tipos</option>' + subcategories.map(subcategory => `<option value="${subcategory.id}">${subcategory.name}</option>`).join('');
            if ([...subcategoryFilter.options].some(option => option.value === current)) subcategoryFilter.value = current;
            subcategoryFilter.disabled = !hasSubcategories;
            subcategoryFilter.classList.toggle('text-slate-400', !hasSubcategories);
            subcategoryFilter.classList.toggle('text-slate-700', hasSubcategories);
            if (!hasSubcategories) subcategoryFilter.value = 'ALL';
        }

        function renderCaseSubcategoryOptions() {
            renderAccessorySubcategoryOptions(document.getElementById('prodCategory').value);
        }

        function renderAccessorySubcategoryOptions(categoryId) {
            const select = document.getElementById('prodSubcategory');
            const current = select.value;
            const subcategories = getAccessorySubcategories(categoryId);
            const placeholder = categoryId === 'proteccion' ? 'Seleccionar tipo de vidrio' : 'Seleccionar tipo de funda';
            select.innerHTML = `<option value="">${placeholder}</option>` + subcategories.map(subcategory => `<option value="${subcategory.id}">${subcategory.name}</option>`).join('') + (categoryId === 'fundas' ? '<option value="otro">Otro tipo</option>' : '');
            if ([...select.options].some(option => option.value === current)) select.value = current;
        }

        function renderCategoriesPage() {
            const container = document.getElementById('categoriesPageList');
            if (!container) return;
            const sort = document.getElementById('categorySort')?.value || 'name';
            const categories = [...CATEGORIES].sort((a, b) => {
                const countA = PRODUCTS.filter(product => product.category === a.id).length;
                const countB = PRODUCTS.filter(product => product.category === b.id).length;
                return sort === 'count' ? countB - countA || a.name.localeCompare(b.name) : a.name.localeCompare(b.name);
            });
            container.innerHTML = categories.map(category => `
                <button onclick="showCategoryProducts('${category.id}')" class="custom-card p-5 text-left hover:border-brand-500 transition"><div class="flex items-center justify-between"><h4 class="font-bold text-slate-900">${category.name}</h4><span class="bg-brand-50 text-brand-700 rounded-full px-2 py-1 text-xs font-bold">${PRODUCTS.filter(product => product.category === category.id).length} productos</span></div><p class="text-[11px] text-slate-500 mt-2">Ver productos de esta categoría</p></button>
            `).join('');
        }

        function showCategoryProducts(categoryId) {
            const category = CATEGORIES.find(item => item.id === categoryId);
            if (!category) return;
            const products = PRODUCTS.filter(product => product.category === categoryId);
            openCategoryId = categoryId;
            document.getElementById('categoryProductsTitle').textContent = `${category.name} (${products.length})`;
            const list = document.getElementById('categoryProductsList');
            list.replaceChildren();
            if (!products.length) {
                const empty = document.createElement('p');
                empty.className = 'text-xs text-slate-400';
                empty.textContent = 'No hay productos en esta categoría.';
                list.appendChild(empty);
            }
            products.forEach(product => {
                const admin = isAdmin();
                const item = document.createElement(admin ? 'button' : 'div');
                item.className = 'border border-slate-200 rounded-xl p-3 flex items-center justify-between text-left' +
                    (admin ? ' hover:border-brand-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-600' : '');
                if (admin) {
                    item.type = 'button';
                    item.title = 'Editar producto';
                    item.addEventListener('click', () => editProduct(product.id));
                }
                const details = document.createElement('div');
                const title = document.createElement('p');
                title.className = 'font-bold text-xs text-slate-900';
                title.textContent = product.title;
                const stock = document.createElement('p');
                stock.className = 'text-[10px] text-slate-500';
                stock.textContent = `${product.brand} · Stock: ${product.stock}`;
                const price = document.createElement('span');
                price.className = 'font-mono-num font-bold text-xs';
                price.textContent = product.currency === 'USD'
                    ? `USD ${formatOptionalMoney(product.priceUsd)} · ARS $${product.price.toLocaleString('es-AR')}`
                    : `$${product.price.toLocaleString('es-AR')}`;
                details.append(title, stock);
                item.append(details, price);
                list.appendChild(item);
            });
            document.getElementById('categoryProductsPanel').classList.remove('hidden');
        }

        function closeCategoryProducts() {
            openCategoryId = null;
            document.getElementById('categoryProductsPanel').classList.add('hidden');
        }

        function renderClients() {
            const body = document.getElementById('clientsTableBody');
            if (!body) return;
            document.getElementById('clientsOptions').innerHTML = CLIENTS.map(client => `<option value="${client.name}">`).join('');
            body.innerHTML = CLIENTS.map(client => {
                const whatsappNumber = (client.phone || '').replace(/\D/g, '');
                const contact = whatsappNumber
                    ? `<a href="https://wa.me/${whatsappNumber}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline" title="Enviar mensaje por WhatsApp"><i class="fa-brands fa-whatsapp"></i>${client.phone}</a>`
                    : '-';
                return `<tr class="border-b border-slate-100"><td class="p-3 font-semibold">${client.name}</td><td class="p-3">${contact}${client.email ? `<span class="block text-[10px] text-slate-500">${client.email}</span>` : ''}</td><td class="p-3">${client.purchaseCount || 0}${client.accountBalance > 0 ? `<span class="block text-[10px] font-mono-num text-amber-700">Saldo anterior sin conciliar: $${client.accountBalance.toLocaleString('es-AR')}</span>` : ''}</td><td class="p-3 text-center"><button onclick="editClient('${client.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs" title="Editar cliente"><i class="fa-solid fa-pen"></i></button></td></tr>`;
            }).join('') || '<tr><td colspan="4" class="p-6 text-center text-slate-400">No hay clientes registrados.</td></tr>';
        }

        async function saveClient(event) {
            event.preventDefault();
            const clientId = document.getElementById('clientId').value;
            const clientData = { name: document.getElementById('clientName').value.trim(), phone: document.getElementById('clientPhone').value.trim(), email: document.getElementById('clientEmail').value.trim() };
            const existingIndex = CLIENTS.findIndex(client => client.id === clientId);
            if (existingIndex > -1) {
                CLIENTS[existingIndex] = { ...CLIENTS[existingIndex], ...clientData };
            } else {
                CLIENTS.push({ id: `CLI-${Date.now()}`, ...clientData, purchaseCount: 0, accountBalance: 0 });
            }
            await saveLocalState();
            cancelClientEdit();
            renderClients();
            showToast(existingIndex > -1 ? 'Cliente actualizado correctamente.' : 'Cliente registrado correctamente.');
        }

        function editClient(clientId) {
            const client = CLIENTS.find(item => item.id === clientId);
            if (!client) return;
            document.getElementById('clientId').value = client.id;
            document.getElementById('clientName').value = client.name;
            document.getElementById('clientPhone').value = client.phone || '';
            document.getElementById('clientEmail').value = client.email || '';
            document.getElementById('clientFormTitle').textContent = 'Editar cliente';
            document.getElementById('clientSubmitButton').textContent = 'Guardar cambios';
            document.getElementById('cancelClientEditButton').classList.remove('hidden');
            document.getElementById('clientName').focus();
        }

        function cancelClientEdit() {
            const form = document.getElementById('clientId').closest('form');
            form.reset();
            document.getElementById('clientId').value = '';
            document.getElementById('clientFormTitle').textContent = 'Clientes';
            document.getElementById('clientSubmitButton').textContent = 'Registrar cliente';
            document.getElementById('cancelClientEditButton').classList.add('hidden');
        }

        function escapeSupplierHtml(value) {
            return escapeReceiptText(value || '');
        }

        function renderSuppliers() {
            const body = document.getElementById('suppliersTableBody');
            if (!body) return;
            if (!isAdmin()) {
                body.innerHTML = '';
                return;
            }
            renderSupplierPaymentRecipientOptions();
            restoreSupplierPaymentPending();

            const query = (document.getElementById('supplierSearch')?.value || '').trim().toLocaleLowerCase('es-AR');
            const visibleSuppliers = SUPPLIERS.filter(supplier =>
                [supplier.name, supplier.taxId, supplier.contact, supplier.phone, supplier.email, supplier.address, supplier.notes]
                    .some(value => String(value || '').toLocaleLowerCase('es-AR').includes(query))
            );
            body.innerHTML = visibleSuppliers.map(supplier => {
                const name = escapeSupplierHtml(supplier.name);
                const taxId = escapeSupplierHtml(supplier.taxId);
                const contact = escapeSupplierHtml(supplier.contact);
                const phone = escapeSupplierHtml(supplier.phone);
                const email = escapeSupplierHtml(supplier.email);
                const address = escapeSupplierHtml(supplier.address);
                const notes = escapeSupplierHtml(supplier.notes);
                const phoneLink = (supplier.phone || '').replace(/\D/g, '');
                return `<tr class="border-b border-slate-100 align-top">
                    <td class="p-3 font-semibold">${name}${taxId ? `<span class="block text-[10px] text-slate-500">${taxId}</span>` : ''}</td>
                    <td class="p-3">${contact || '-'}</td>
                    <td class="p-3">${phoneLink ? `<a href="https://wa.me/${encodeURIComponent(phoneLink)}" target="_blank" rel="noopener noreferrer" class="font-semibold text-emerald-700 hover:underline">${phone}</a>` : phone || '-'}</td>
                    <td class="p-3">${email ? `<a href="mailto:${email}" class="text-brand-700 hover:underline">${email}</a>` : '-'}</td>
                    <td class="p-3">${address || '-'}${notes ? `<span class="block mt-1 text-[10px] text-slate-500 whitespace-pre-wrap">${notes}</span>` : ''}</td>
                    <td class="p-3 text-center whitespace-nowrap">
                        <button onclick="editSupplier('${supplier.id}')" class="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs" title="Editar proveedor" aria-label="Editar proveedor"><i class="fa-solid fa-pen"></i></button>
                        <button onclick="deleteSupplier('${supplier.id}')" class="p-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 text-xs" title="Eliminar proveedor" aria-label="Eliminar proveedor"><i class="fa-solid fa-trash"></i></button>
                    </td>
                </tr>`;
            }).join('') || `<tr><td colspan="6" class="p-6 text-center text-slate-400">${query ? 'No se encontraron proveedores con esa búsqueda.' : 'No hay proveedores registrados.'}</td></tr>`;
        }

        function renderSupplierPaymentRecipientOptions() {
            const select = document.getElementById('supplierPaymentRecipient');
            if (!select) return;
            const selectedValue = select.value;
            select.innerHTML = '<option value="other">Otro destinatario</option>' + SUPPLIERS
                .map(supplier => `<option value="${escapeSupplierHtml(supplier.id)}">${escapeSupplierHtml(supplier.name)}</option>`)
                .join('');
            select.value = SUPPLIERS.some(supplier => supplier.id === selectedValue) ? selectedValue : 'other';
            updateSupplierPaymentRecipient();
        }

        function updateSupplierPaymentRecipient() {
            const select = document.getElementById('supplierPaymentRecipient');
            const nameInput = document.getElementById('supplierPaymentOtherName');
            if (!select || !nameInput) return;
            const isOther = select.value === 'other';
            nameInput.classList.toggle('hidden', !isOther);
            nameInput.required = isOther;
        }

        function supplierPaymentPendingKey() {
            const user = firebase.auth().currentUser;
            if (!user) throw new Error('La sesión venció. Inicia sesión nuevamente para registrar el pago.');
            return `bestore_supplier_payment_pending_${user.uid}`;
        }

        function isValidSupplierPaymentPending(pending) {
            return !!pending && /^[a-f0-9-]{36}$/i.test(pending.operationId || '') &&
                Number.isSafeInteger(pending.amountCents) && pending.amountCents > 0 &&
                ['cash', 'transfer'].includes(pending.medium) &&
                (pending.supplierId == null || (typeof pending.supplierId === 'string' &&
                    /^[A-Za-z0-9_-]{1,100}$/.test(pending.supplierId))) &&
                typeof pending.payeeName === 'string' && pending.payeeName.length <= 120 &&
                typeof pending.note === 'string' && pending.note.length <= 300;
        }

        function restoreSupplierPaymentPending() {
            try {
                const key = supplierPaymentPendingKey();
                const uid = firebase.auth().currentUser.uid;
                if (supplierPaymentPendingRestoredFor === uid) return;
                supplierPaymentPendingRestoredFor = uid;
                const stored = localStorage.getItem(key);
                if (!stored) return;
                const pending = JSON.parse(stored);
                if (!isValidSupplierPaymentPending(pending)) {
                    throw new Error('Hay un pago pendiente local con datos inválidos. Contacta a un administrador antes de continuar.');
                }
                const supplier = SUPPLIERS.find(item => item.id === pending.supplierId);
                document.getElementById('supplierPaymentRecipient').value = supplier ? supplier.id : 'other';
                document.getElementById('supplierPaymentOtherName').value = pending.payeeName;
                document.getElementById('supplierPaymentAmount').value = (pending.amountCents / 100).toFixed(2);
                document.getElementById('supplierPaymentMedium').value = pending.medium;
                document.getElementById('supplierPaymentNote').value = pending.note;
                updateSupplierPaymentRecipient();
                document.getElementById('supplierPaymentMessage').textContent =
                    'Hay un pago pendiente. Al enviarlo se reintentará la misma operación para evitar un débito duplicado.';
            } catch (error) {
                console.error('No se pudo recuperar el pago pendiente al proveedor:', error);
                showToast(error.message || 'No se pudo recuperar el pago pendiente.');
            }
        }

        async function saveSupplierPayment(event) {
            event.preventDefault();
            if (!requireAdmin()) return;

            const button = document.getElementById('supplierPaymentSubmitButton');
            const message = document.getElementById('supplierPaymentMessage');
            let key;
            let pending;
            try {
                key = supplierPaymentPendingKey();
                const stored = localStorage.getItem(key);
                pending = stored ? JSON.parse(stored) : null;
                if (pending && !isValidSupplierPaymentPending(pending)) {
                    throw new Error('Hay un pago pendiente local con datos inválidos. Contacta a un administrador antes de continuar.');
                }
                if (!pending) {
                    const rawAmount = Number(document.getElementById('supplierPaymentAmount').value);
                    const amountCents = Math.round(rawAmount * 100);
                    if (!Number.isFinite(rawAmount) || rawAmount <= 0 || !Number.isSafeInteger(amountCents) || amountCents <= 0) {
                        showToast('Ingresa un importe válido mayor que cero.');
                        return;
                    }
                    const selectedId = document.getElementById('supplierPaymentRecipient').value;
                    const supplier = SUPPLIERS.find(item => item.id === selectedId);
                    const otherName = document.getElementById('supplierPaymentOtherName').value.trim();
                    if (selectedId !== 'other' && !supplier) {
                        showToast('Selecciona un proveedor válido.');
                        return;
                    }
                    if (!supplier && !otherName) {
                        showToast('Indica el nombre del destinatario.');
                        return;
                    }
                    pending = {
                        operationId: createOperationId(),
                        supplierId: supplier ? supplier.id : null,
                        payeeName: supplier ? supplier.name : otherName,
                        amountCents,
                        medium: document.getElementById('supplierPaymentMedium').value,
                        note: document.getElementById('supplierPaymentNote').value.trim()
                    };
                    localStorage.setItem(key, JSON.stringify(pending));
                } else {
                    message.textContent = 'Se reintentará el pago anterior pendiente para evitar un débito duplicado.';
                }
            } catch (error) {
                console.error('No se pudo preparar el pago al proveedor:', error);
                showToast(error.message || 'No se pudo guardar la solicitud del pago.');
                return;
            }

            button.disabled = true;
            try {
                await callSecureFunction('recordSupplierPayment', pending);
                localStorage.removeItem(key);
                document.getElementById('supplierPaymentForm').reset();
                updateSupplierPaymentRecipient();
                message.textContent = 'Pago registrado y descontado de la caja segura.';
                showToast('Pago extra registrado correctamente.');
            } catch (error) {
                console.error('No se pudo registrar el pago al proveedor:', error);
                const code = String(error.code || '').replace(/^functions\//, '');
                if (['failed-precondition', 'invalid-argument'].includes(code)) {
                    localStorage.removeItem(key);
                    message.textContent = 'El pago no se registró. Corrige los datos o verifica que la caja esté abierta y tenga saldo suficiente.';
                } else {
                    message.textContent = 'No se confirmó el pago. Puedes reintentar sin generar un débito duplicado.';
                }
                showToast(error.message || 'No se pudo registrar el pago extra.');
                return;
            } finally {
                button.disabled = false;
            }
            await Promise.all([refreshSupplierPayments(), refreshSecureRegisters().catch(error => {
                console.error('El pago se registró, pero no se pudo actualizar el estado de las cajas:', error);
                showToast('El pago se registró, pero no se pudo actualizar el saldo visible de la caja.');
            })]);
        }

        async function refreshSupplierPayments() {
            const body = document.getElementById('supplierPaymentsTableBody');
            if (!body || !isAdmin()) return;
            const request = ++supplierPaymentsRequest;
            body.innerHTML = '<tr><td colspan="5" class="p-6 text-center text-slate-400">Cargando pagos…</td></tr>';
            try {
                const payments = await callSecureFunction('listSupplierPayments');
                if (!Array.isArray(payments)) throw new Error('El backend devolvió un historial de pagos inválido.');
                if (request !== supplierPaymentsRequest) return;
                body.innerHTML = payments.map(payment => {
                    const timestamp = payment.createdAt ? new Date(payment.createdAt) : null;
                    const date = timestamp && !Number.isNaN(timestamp.getTime())
                        ? timestamp.toLocaleString('es-AR') : 'Fecha no disponible';
                    const medium = payment.medium === 'cash' ? 'Efectivo'
                        : payment.medium === 'transfer' ? 'Transferencia' : 'Desconocido';
                    const amount = Number.isSafeInteger(payment.amountCents)
                        ? `$${(payment.amountCents / 100).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : 'Importe inválido';
                    return `<tr class="border-b border-slate-100">
                        <td class="p-3 whitespace-nowrap">${escapeSupplierHtml(date)}</td>
                        <td class="p-3 font-semibold">${escapeSupplierHtml(payment.payeeName)}</td>
                        <td class="p-3">${medium}</td>
                        <td class="p-3 whitespace-pre-wrap">${escapeSupplierHtml(payment.note) || '-'}</td>
                        <td class="p-3 text-right font-bold text-red-700">${amount}</td>
                    </tr>`;
                }).join('') || '<tr><td colspan="5" class="p-6 text-center text-slate-400">Todavía no hay pagos extras registrados.</td></tr>';
            } catch (error) {
                if (request !== supplierPaymentsRequest) return;
                console.error('No se pudo consultar el historial de pagos a proveedores:', error);
                body.innerHTML = '<tr><td colspan="5" class="p-6 text-center text-red-600">No se pudo cargar el historial de pagos.</td></tr>';
                showToast(error.message || 'No se pudo consultar el historial de pagos.');
            }
        }

        async function saveSupplier(event) {
            event.preventDefault();
            if (!requireAdmin()) return;

            const supplierId = document.getElementById('supplierId').value;
            const supplierData = {
                name: document.getElementById('supplierName').value.trim(),
                taxId: document.getElementById('supplierTaxId').value.trim(),
                contact: document.getElementById('supplierContact').value.trim(),
                phone: document.getElementById('supplierPhone').value.trim(),
                email: document.getElementById('supplierEmail').value.trim(),
                address: document.getElementById('supplierAddress').value.trim(),
                notes: document.getElementById('supplierNotes').value.trim()
            };
            const normalizedTaxId = supplierData.taxId.replace(/[\s-]/g, '').toLocaleLowerCase('es-AR');
            if (normalizedTaxId && SUPPLIERS.some(supplier =>
                supplier.id !== supplierId &&
                (supplier.taxId || '').replace(/[\s-]/g, '').toLocaleLowerCase('es-AR') === normalizedTaxId
            )) {
                showToast('Ya existe un proveedor con ese CUIT / identificación fiscal.');
                return;
            }

            const existingIndex = SUPPLIERS.findIndex(supplier => supplier.id === supplierId);
            if (existingIndex > -1) {
                SUPPLIERS[existingIndex] = { ...SUPPLIERS[existingIndex], ...supplierData };
            } else {
                SUPPLIERS.push({ id: `SUP-${Date.now()}`, ...supplierData });
            }
            await saveLocalState();
            cancelSupplierEdit();
            renderSuppliers();
            showToast(existingIndex > -1 ? 'Proveedor actualizado correctamente.' : 'Proveedor registrado correctamente.');
        }

        function editSupplier(supplierId) {
            if (!requireAdmin()) return;
            const supplier = SUPPLIERS.find(item => item.id === supplierId);
            if (!supplier) return;
            document.getElementById('supplierId').value = supplier.id;
            document.getElementById('supplierName').value = supplier.name || '';
            document.getElementById('supplierTaxId').value = supplier.taxId || '';
            document.getElementById('supplierContact').value = supplier.contact || '';
            document.getElementById('supplierPhone').value = supplier.phone || '';
            document.getElementById('supplierEmail').value = supplier.email || '';
            document.getElementById('supplierAddress').value = supplier.address || '';
            document.getElementById('supplierNotes').value = supplier.notes || '';
            document.getElementById('supplierFormTitle').textContent = 'Editar proveedor';
            document.getElementById('supplierSubmitButton').textContent = 'Guardar cambios';
            document.getElementById('cancelSupplierEditButton').classList.remove('hidden');
            document.getElementById('supplierName').focus();
        }

        function cancelSupplierEdit() {
            const form = document.getElementById('supplierForm');
            if (!form) return;
            form.reset();
            document.getElementById('supplierId').value = '';
            document.getElementById('supplierFormTitle').textContent = 'Proveedores';
            document.getElementById('supplierSubmitButton').textContent = 'Registrar proveedor';
            document.getElementById('cancelSupplierEditButton').classList.add('hidden');
        }

        async function deleteSupplier(supplierId) {
            if (!requireAdmin()) return;
            const supplier = SUPPLIERS.find(item => item.id === supplierId);
            if (!supplier || !confirm(`¿Eliminar al proveedor "${supplier.name}"?`)) return;
            SUPPLIERS = SUPPLIERS.filter(item => item.id !== supplierId);
            await saveLocalState();
            renderSuppliers();
            showToast('Proveedor eliminado correctamente.');
        }

        async function markPhoneSold(id) {
            if (!requireAdmin()) return;
            const phone = PHONES.find(item => item.id === id);
            if (!phone) return;
            try {
                await callSecureFunction('saveInventoryItem', {
                    id: phone.id,
                    name: [phone.brand, phone.model, phone.storage, phone.condition].filter(Boolean).join(' '),
                    type: 'phone',
                    active: false,
                    stock: 0,
                    priceCents: Math.round(phone.price * 100),
                    currency: phone.currency || 'ARS',
                    priceUsd: phone.priceUsd ?? null,
                    expectedDollarRate: dailyDollarRate
                });
                phone.status = 'Vendido';
                await saveLocalState({ throwOnRemoteError: true });
            } catch (error) {
                console.error('No se pudo actualizar el celular en el inventario seguro:', error);
                showToast(error.message || 'No se pudo actualizar el celular.');
                return;
            }
            renderPhonesTable();
            renderDashboard();
        }

        async function deletePhone(id) {
            if (!requireAdmin()) return;
            const phone = PHONES.find(item => item.id === id);
            if (!phone) return;
            try {
                await callSecureFunction('saveInventoryItem', {
                    id: phone.id,
                    name: [phone.brand, phone.model, phone.storage, phone.condition].filter(Boolean).join(' '),
                    type: 'phone',
                    active: false,
                    stock: 0,
                    priceCents: Math.round(phone.price * 100),
                    currency: phone.currency || 'ARS',
                    priceUsd: phone.priceUsd ?? null,
                    expectedDollarRate: dailyDollarRate
                });
                PHONES = PHONES.filter(item => item.id !== id);
                await saveLocalState({ throwOnRemoteError: true });
            } catch (error) {
                console.error('No se pudo desactivar el celular en el inventario seguro:', error);
                showToast(error.message || 'No se pudo eliminar el celular.');
                return;
            }
            renderPhonesTable();
            renderDashboard();
        }

        function openCategoryModal() {
            if (!requireAdmin()) return;
            renderCategoryList();
            document.getElementById('categoryModal').classList.remove('hidden');
        }

        function closeCategoryModal() {
            document.getElementById('categoryModal').classList.add('hidden');
        }

        function renderCategoryList() {
            document.getElementById('categoryList').innerHTML = CATEGORIES.map(category => `
                <div class="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-xs">
                    <span class="font-semibold">${category.name}</span>
                    ${isAdmin() ? `<div class="flex items-center gap-2"><button onclick="renameCategory('${category.id}')" class="text-slate-600 hover:text-brand-600" title="Editar nombre de categoría"><i class="fa-solid fa-pen"></i></button><button onclick="deleteCategory('${category.id}')" class="text-red-600 hover:text-red-800" title="Eliminar"><i class="fa-solid fa-trash"></i></button></div>` : ''}
                </div>
            `).join('');
        }

        async function renameCategory(id) {
            if (!requireAdmin()) return;
            const category = CATEGORIES.find(item => item.id === id);
            if (!category) return;
            const name = window.prompt('Nuevo nombre de la categoría:', category.name);
            if (name === null) return;
            const normalizedName = name.trim();
            if (!normalizedName) return showToast('El nombre de la categoría no puede estar vacío.');
            if (CATEGORIES.some(item => item.id !== id && item.name.toLowerCase() === normalizedName.toLowerCase())) {
                return showToast('Ya existe una categoría con ese nombre.');
            }
            if (normalizedName === category.name) return;

            const previousName = category.name;
            category.name = normalizedName;
            try {
                await saveLocalState({ throwOnRemoteError: true });
            } catch (error) {
                category.name = previousName;
                console.error('No se pudo actualizar el nombre de la categoría:', error);
                showToast(error.message || 'No se pudo actualizar la categoría.');
                return;
            }

            renderCategoryList();
            renderCategorySelects();
            renderCategoriesPage();
            renderPOSCategories();
            renderPOSItemsGrid();
            renderAccTable();
            showToast('Nombre de categoría actualizado.');
        }

        async function saveCategory(event) {
            event.preventDefault();
            if (!requireAdmin()) return;
            const name = document.getElementById('categoryName').value.trim();
            const id = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
            if (!id || CATEGORIES.some(category => category.id === id)) return showToast('La categoría ya existe.');
            CATEGORIES.push({ id, name });
            document.getElementById('categoryName').value = '';
            await saveLocalState();
            renderCategorySelects();
            renderCategoryList();
        }

        async function deleteCategory(id) {
            if (!requireAdmin()) return;
            if (PRODUCTS.some(product => product.category === id)) return showToast('No se puede eliminar una categoría con productos.');
            CATEGORIES = CATEGORIES.filter(category => category.id !== id);
            await saveLocalState();
            renderCategorySelects();
            renderCategoryList();
        }

        function calculateTradeInValue() {
            if (dailyDollarRate <= 0) {
                showToast('Carga la cotización del dólar del día para calcular el canje.');
                return;
            }
            const model = document.getElementById('canjeModelSelect').value;
            const storageGb = Number(document.getElementById('canjeStorageSelect').value);
            const battery = parseInt(document.getElementById('canjeBatteryInput').value) || 85;
            const item = IPHONE_TRADE_IN_RATES.find(rate => rate.model === model && rate.storageGb === storageGb);
            if (!item) {
                showToast('No existe una cotización para el modelo y almacenamiento seleccionados.');
                return;
            }

            const baseValuationUsd = battery >= 90 ? item.over90Usd : item.under90Usd;
            const repairDiscountUsd = Math.max(0, Number(document.getElementById('canjeRepairDiscountUsd').value) || 0);
            activeTradeInValuationUsd = Math.max(0, baseValuationUsd - repairDiscountUsd);
            activeTradeInValuation = Math.round(activeTradeInValuationUsd * dailyDollarRate / 1000) * 1000;

            document.getElementById('canjeValuationResult').textContent = `USD ${activeTradeInValuationUsd.toLocaleString('en-US')}`;
            const breakdown = document.getElementById('canjeValuationBreakdown');
            breakdown.textContent = repairDiscountUsd > 0
                ? `USD ${baseValuationUsd.toLocaleString('en-US')} - USD ${repairDiscountUsd.toLocaleString('en-US')} por reparaciones`
                : `Cotización base: USD ${baseValuationUsd.toLocaleString('en-US')}`;
            breakdown.classList.remove('hidden');
            document.getElementById('canjeValuationArs').textContent = `$${activeTradeInValuation.toLocaleString('es-AR')} ARS`;
            document.getElementById('canjeValuationRate').textContent = `Cotización del dólar: $${dailyDollarRate.toLocaleString('es-AR')} ARS`;
            document.getElementById('canjeResultCard').classList.remove('hidden');
        }

        function toggleCanjeDamageFields() {
            const hasDetails = document.getElementById('canjeConditionSelect').value === 'Detalles';
            document.getElementById('canjeDamageFields').classList.toggle('hidden', !hasDetails);
            if (!hasDetails) {
                document.querySelectorAll('input[name="canjeDamage"]').forEach(checkbox => checkbox.checked = false);
                document.getElementById('canjeOtherDamageText').value = '';
                document.getElementById('canjeOtherDamageText').classList.add('hidden');
            }
        }

        function toggleCanjeOtherDamage() {
            const otherInput = document.getElementById('canjeOtherDamageText');
            const isOtherSelected = document.getElementById('canjeOtherDamage').checked;
            otherInput.classList.toggle('hidden', !isOtherSelected);
            if (!isOtherSelected) otherInput.value = '';
        }

        function applyCanjeToPOS() {
            if (activeTradeInValuation <= 0) return;
            switchTab('pos');
            document.getElementById('posSearchInput').value = '';
            posState.phoneConditionFilter = 'Nuevo';
            setPOSCategory('celulares');
            document.getElementById('posCanjeDeduction').value = activeTradeInValuation;
            calculatePOSTotals();
            showToast(`$${activeTradeInValuation.toLocaleString('es-AR')} cargados como descuento. Selecciona un celular nuevo en stock.`);
        }

        function intakeUsedPhoneFromCanje() {
            if (!requireAdmin()) return;
            if (activeTradeInValuation <= 0) return;
            const brand = document.getElementById('canjeBrandSelect').value;
            const model = document.getElementById('canjeModelSelect').value;
            const storage = document.getElementById('canjeStorageSelect').value;
            const condition = document.getElementById('canjeConditionSelect').value;
            const battery = parseInt(document.getElementById('canjeBatteryInput').value) || 85;

            // Pre-fill phone modal
            openPhoneModal();
            document.getElementById('phoneBrand').value = brand;
            document.getElementById('phoneModel').value = model;
            document.getElementById('phoneCondition').value = condition === 'Detalles' ? 'Usado con detalles' : `Usado ${condition}`;
            document.getElementById('phoneBattery').value = battery;
            document.getElementById('phoneStorage').value = storage;
            document.getElementById('phoneCurrency').value = 'USD';
            document.getElementById('phonePrice').value = Math.round(activeTradeInValuationUsd * 1.25);
            updatePhonePriceLabel();
            showToast("Ficha de Smartphone pre-completada con la cotización.");
        }

        /* MODAL CRUD OPERATIONS FOR ACCESSORIES */
        let productEditingStock = null;

        function openProductModal() {
            if (!requireAdmin()) return;
            productEditingStock = null;
            hideProductFeedback();
            document.getElementById('productForm').reset();
            document.getElementById('prodId').value = '';
            document.getElementById('productModalTitle').textContent = 'Cargar Nuevo Producto';
            renderCaseSubcategoryOptions();
            updateProductSubcategoryField();
            updateProductPriceLabel();
            document.getElementById('productModal').classList.remove('hidden');
        }

        function closeProductModal() {
            hideProductFeedback();
            document.getElementById('productModal').classList.add('hidden');
        }

        function getProductSaveErrorMessage(error) {
            if (['resource-exhausted', 'firestore/resource-exhausted'].includes(error.code)) {
                return 'Firestore rechazó los datos por superar el límite de tamaño del documento.';
            }
            if (['permission-denied', 'firestore/permission-denied'].includes(error.code)) {
                return 'Firebase rechazó el guardado por permisos. Verifica que tu usuario tenga rol de administrador.';
            }
            if (error.code === 'auth/no-current-user') {
                return 'La sesión de Firebase venció. Vuelve a iniciar sesión para sincronizar los cambios.';
            }
            return error.message || 'No se pudo guardar el producto. Revisa los datos e intenta nuevamente.';
        }

        function updateProductPriceLabel() {
            const currency = document.getElementById('prodCurrency').value || 'ARS';
            document.getElementById('prodPriceLabel').textContent = `Precio de Lista (${currency}) *`;
            updateProductConvertedPrice();
        }

        function updateProductConvertedPrice() {
            const currency = document.getElementById('prodCurrency').value || 'ARS';
            const enteredPrice = parseFloat(document.getElementById('prodPrice').value) || 0;
            const converted = currency === 'USD'
                ? (dailyDollarRate > 0 ? enteredPrice * dailyDollarRate : 0)
                : enteredPrice;
            const convertedPrice = converted > 0 ? Math.round(converted) : '';
            document.getElementById('prodConvertedPrice').value = convertedPrice ? `$${convertedPrice.toLocaleString('es-AR')}` : '';
            document.getElementById('prodCashPrice').value = convertedPrice;
        }

        async function saveProduct(e) {
            e.preventDefault();
            if (!requireAdmin()) return;
            const id = document.getElementById('prodId').value || `ACC-${Date.now().toString().slice(-4)}`;
            const title = document.getElementById('prodTitle').value;
            const category = document.getElementById('prodCategory').value;
            let subcategory = ['fundas', 'proteccion'].includes(category) ? document.getElementById('prodSubcategory').value : '';
            if (subcategory === 'otro') subcategory = saveCustomCaseSubcategory(document.getElementById('prodCustomSubcategory').value);
            const brand = document.getElementById('prodBrand').value;
            const stock = parseInt(document.getElementById('prodStock').value) || 0;
            const minStock = parseInt(document.getElementById('prodMinStock').value) || 3;
            const cost = parseFloat(document.getElementById('prodCost').value) || 0;
            const currency = document.getElementById('prodCurrency').value || 'ARS';
            const enteredPrice = parseFloat(document.getElementById('prodPrice').value) || 0;
            if (currency === 'USD' && dailyDollarRate <= 0) {
                showToast('Carga primero la cotización del dólar para guardar un precio en USD.');
                return;
            }
            const priceUsd = currency === 'USD' ? enteredPrice : null;
            const price = currency === 'USD' ? Math.round(enteredPrice * dailyDollarRate) : enteredPrice;
            const cashPrice = price;
            const barcode = document.getElementById('prodBarcode').value.trim();

            const existingIndex = PRODUCTS.findIndex(p => p.id === id);
            const status = stock > 0 ? 'Activo' : 'Anulado';
            const productObj = { ...PRODUCTS[existingIndex], id, title, category, subcategory, brand, stock, minStock, cost, price, priceUsd, currency, cashPrice, barcode, status };

            const isUpdate = existingIndex > -1;

            try {
                await callSecureFunction('saveInventoryItem', {
                    id,
                    name: title,
                    type: 'acc',
                    active: status !== 'Anulado',
                    stock,
                    ...(isUpdate ? { expectedStock: productEditingStock ?? PRODUCTS[existingIndex].stock } : {}),
                    priceCents: Math.round(price * 100)
                });
                if (isUpdate) {
                    PRODUCTS[existingIndex] = productObj;
                } else {
                    PRODUCTS.push(productObj);
                }

                await saveLocalState({ throwOnRemoteError: true });
                renderDashboard();
                renderAccTable();
                renderCaseSubcategoryOptions();
                updateAccessorySubcategoryFilter();
                renderCategoriesPage();
                if (openCategoryId) showCategoryProducts(openCategoryId);
                document.getElementById('productForm').reset();
                document.getElementById('prodId').value = '';
                document.getElementById('productModalTitle').textContent = 'Cargar Nuevo Producto';
                updateProductPriceLabel();
                showProductFeedback(isUpdate ? 'Producto actualizado exitosamente.' : 'Nuevo producto cargado al inventario.', true);
            } catch (error) {
                console.error('No se pudo guardar el producto:', error);
                showProductFeedback(getProductSaveErrorMessage(error), false);
            }
        }

        function showProductFeedback(message, isSuccess) {
            const feedback = document.getElementById('productFeedback');
            const icon = document.getElementById('productFeedbackIcon');

            clearTimeout(productFeedbackTimer);
            icon.className = `mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full text-xl ${isSuccess ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`;
            icon.innerHTML = isSuccess ? '<i class="fa-solid fa-circle-check"></i>' : '<i class="fa-solid fa-circle-exclamation"></i>';
            document.getElementById('productFeedbackMessage').textContent = message;
            feedback.classList.remove('hidden');
            productFeedbackTimer = setTimeout(hideProductFeedback, 2200);
        }

        function hideProductFeedback() {
            clearTimeout(productFeedbackTimer);
            productFeedbackTimer = null;
            const feedback = document.getElementById('productFeedback');
            if (feedback) feedback.classList.add('hidden');
        }

        function editProduct(id) {
            if (!requireAdmin()) return;
            const p = PRODUCTS.find(item => item.id === id);
            if (!p) return;

            productEditingStock = p.stock;
            hideProductFeedback();
            document.getElementById('prodId').value = p.id;
            document.getElementById('prodTitle').value = p.title;
            document.getElementById('prodCategory').value = p.category;
            renderCaseSubcategoryOptions();
            document.getElementById('prodSubcategory').value = p.subcategory || '';
            updateProductSubcategoryField();
            document.getElementById('prodBrand').value = p.brand;
            document.getElementById('prodStock').value = p.stock;
            document.getElementById('prodMinStock').value = p.minStock;
            document.getElementById('prodCost').value = p.cost;
            document.getElementById('prodCurrency').value = p.currency || 'ARS';
            document.getElementById('prodPrice').value = p.currency === 'USD' ? p.priceUsd : p.price;
            updateProductPriceLabel();
            document.getElementById('prodBarcode').value = p.barcode || '';

            document.getElementById('productModalTitle').textContent = 'Editar Producto';
            document.getElementById('productModal').classList.remove('hidden');
        }

        async function toggleProductStatus(id) {
            if (!requireAdmin()) return;
            const product = PRODUCTS.find(item => item.id === id);
            if (!product) return;
            const nextStatus = product.status === 'Anulado' ? 'Activo' : 'Anulado';
            if (nextStatus === 'Activo') {
                if (product.stock <= 0) return showToast('Repone stock antes de reactivar el producto.');
            }
            try {
                await callSecureFunction('saveInventoryItem', {
                    id: product.id,
                    name: product.title,
                    type: 'acc',
                    active: nextStatus === 'Activo',
                    stock: product.stock,
                    expectedStock: product.stock,
                    priceCents: Math.round(product.price * 100)
                });
                product.status = nextStatus;
                await saveLocalState({ throwOnRemoteError: true });
            } catch (error) {
                console.error('No se pudo actualizar el estado seguro del producto:', error);
                showToast(error.message || 'No se pudo actualizar el producto.');
                return;
            }
            renderDashboard();
            renderAccTable();
            showToast(product.status === 'Anulado' ? 'Producto anulado del catálogo.' : 'Producto reactivado en el catálogo.');
        }

        async function quickAddStock(id, amount) {
            if (!requireAdmin()) return;
            const p = PRODUCTS.find(item => item.id === id);
            if (p) {
                const stock = Math.max(0, p.stock + amount);
                const status = stock === 0 ? 'Anulado' : 'Activo';
                try {
                    await callSecureFunction('saveInventoryItem', {
                        id: p.id,
                        name: p.title,
                        type: 'acc',
                        active: status !== 'Anulado',
                        stock,
                        expectedStock: p.stock,
                        priceCents: Math.round(p.price * 100)
                    });
                    p.stock = stock;
                    p.status = status;
                    await saveLocalState({ throwOnRemoteError: true });
                } catch (error) {
                    console.error('No se pudo ajustar el stock seguro:', error);
                    showToast(error.message || 'No se pudo ajustar el stock.');
                    return;
                }
                renderDashboard();
                renderAccTable();
                showToast(`Stock actualizado para ${p.title}`);
            }
        }

        function confirmProductDeletion() {
            const modal = document.getElementById('deleteProductConfirmModal');
            const acceptButton = document.getElementById('deleteProductConfirmAccept');
            const cancelButton = document.getElementById('deleteProductConfirmCancel');
            const previousFocus = document.activeElement;
            return new Promise(resolve => {
                const finish = confirmed => {
                    modal.classList.add('hidden');
                    acceptButton.removeEventListener('click', accept);
                    cancelButton.removeEventListener('click', cancel);
                    modal.removeEventListener('click', onBackdrop);
                    document.removeEventListener('keydown', onKeydown);
                    previousFocus?.focus?.();
                    resolve(confirmed);
                };
                const accept = () => finish(true);
                const cancel = () => finish(false);
                const onBackdrop = event => {
                    if (event.target === modal) cancel();
                };
                const onKeydown = event => {
                    if (event.key === 'Escape') cancel();
                    if (event.key === 'Enter' && document.activeElement === acceptButton) accept();
                };
                acceptButton.addEventListener('click', accept);
                cancelButton.addEventListener('click', cancel);
                modal.addEventListener('click', onBackdrop);
                document.addEventListener('keydown', onKeydown);
                modal.classList.remove('hidden');
                acceptButton.focus();
            });
        }

        async function deleteProduct(id) {
            if (!requireAdmin() || productDeletionInProgress) return;
            const product = PRODUCTS.find(item => item.id === id);
            if (!product) return;
            productDeletionInProgress = true;
            try {
                document.getElementById('deleteProductConfirmName').textContent = product.title;
                if (!await confirmProductDeletion()) return;
                try {
                    const result = await callSecureFunction('deleteInventoryItem', { id: product.id });
                    if (!result || result.id !== product.id) {
                        throw new Error('El servidor devolvió una respuesta inválida. Vuelve a iniciar sesión para comprobar el inventario.');
                    }
                } catch (error) {
                    console.error('No se pudo confirmar la eliminación del artículo:', error);
                    const code = String(error.code || '').replace(/^functions\//, '');
                    showToast(code === 'internal' || code === 'unavailable'
                        ? 'No se pudo confirmar la eliminación. Verifica la conexión y que la función de eliminación esté publicada; vuelve a iniciar sesión para consultar el inventario.'
                        : error.message || 'No se pudo eliminar el producto.');
                    return;
                }
                PRODUCTS = PRODUCTS.filter(item => item.id !== id);
                let storageUpdated = true;
                try {
                    localStorage.setItem('bestore_internal_products', JSON.stringify(PRODUCTS));
                } catch (error) {
                    console.error('El producto se eliminó, pero no se pudo actualizar el almacenamiento local:', error);
                    storageUpdated = false;
                }
                renderDashboard();
                renderAccTable();
                renderPOSCategories();
                renderPOSItemsGrid();
                renderCategoriesPage();
                if (openCategoryId) showCategoryProducts(openCategoryId);
                showToast(storageUpdated ? `${product.title} fue eliminado del inventario.`
                    : 'Producto eliminado en Firebase, pero no se pudo actualizar el almacenamiento de este dispositivo.');
            } finally {
                productDeletionInProgress = false;
            }
        }

        /* MODAL CRUD OPERATIONS FOR PHONES */
        function openPhoneModal() {
            if (!requireAdmin()) return;
            document.getElementById('phoneForm').reset();
            document.getElementById('phoneId').value = '';
            document.getElementById('phoneModalTitle').textContent = 'Ingresar Unidad Smartphone';
            renderPhoneIssueOptions();
            updatePhoneIssuesField();
            document.getElementById('phoneModal').classList.remove('hidden');
        }

        function closePhoneModal() {
            document.getElementById('phoneModal').classList.add('hidden');
        }

        function updatePhonePriceLabel() {
            const currency = document.getElementById('phoneCurrency').value;
            document.getElementById('phonePriceLabel').textContent = `Precio Efectivo / Transf. (${currency}) *`;
            updatePhoneConvertedPrice();
        }

        function updatePhoneConvertedPrice() {
            const currency = document.getElementById('phoneCurrency').value;
            const enteredPrice = parseFloat(document.getElementById('phonePrice').value) || 0;
            const converted = currency === 'USD' ? enteredPrice * dailyDollarRate : enteredPrice;
            const output = document.getElementById('phoneConvertedPrice');
            output.value = converted > 0 ? `$${Math.round(converted).toLocaleString('es-AR')}` : '';
        }

        function validatePhoneImei() {
            const input = document.getElementById('phoneImei');
            const feedback = document.getElementById('phoneImeiFeedback');
            const imei = input.value.trim().toLowerCase();
            const currentId = document.getElementById('phoneId').value;
            const duplicate = PHONES.find(phone => phone.imei.trim().toLowerCase() === imei && phone.id !== currentId);

            input.classList.toggle('border-red-500', Boolean(duplicate));
            input.classList.toggle('border-emerald-500', Boolean(imei) && !duplicate);
            feedback.textContent = duplicate ? 'Este IMEI ya existe en el inventario o fue registrado previamente.' : imei ? 'IMEI disponible.' : '';
            feedback.className = `mt-1 text-[10px] font-semibold ${duplicate ? 'text-red-600' : 'text-emerald-600'}`;
            return !duplicate;
        }

        function getPhoneIssueName(issueId) {
            return PHONE_ISSUES.find(issue => issue.id === issueId)?.name || issueId;
        }

        function renderPhoneIssueOptions(selectedIssues = []) {
            const container = document.getElementById('phoneIssuesOptions');
            container.innerHTML = PHONE_ISSUES.map(issue => `
                <label class="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 text-[11px] text-slate-700">
                    <input type="checkbox" name="phoneIssues" value="${issue.id}" ${selectedIssues.includes(issue.id) ? 'checked' : ''} class="accent-amber-600">
                    <span>${issue.name}</span>
                </label>
            `).join('');
        }

        function updatePhoneIssuesField() {
            const isUsed = document.getElementById('phoneCondition').value.includes('Usado');
            document.getElementById('phoneIssuesField').classList.toggle('hidden', !isUsed);
        }

        async function addCustomPhoneIssue() {
            const input = document.getElementById('phoneCustomIssue');
            const name = input.value.trim();
            if (!name) return;
            const selectedIssues = [...document.querySelectorAll('input[name="phoneIssues"]:checked')].map(checkbox => checkbox.value);
            const existing = PHONE_ISSUES.find(issue => issue.name.toLowerCase() === name.toLowerCase());
            if (!existing) {
                const baseId = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'detalle-equipo';
                let id = baseId;
                let suffix = 2;
                while (PHONE_ISSUES.some(issue => issue.id === id)) id = `${baseId}-${suffix++}`;
                PHONE_ISSUES.push({ id, name });
                await saveLocalState();
                renderPhoneIssueOptions([...selectedIssues, id]);
            } else {
                renderPhoneIssueOptions([...selectedIssues, existing.id]);
            }
            input.value = '';
        }

        async function savePhoneUnit(e) {
            e.preventDefault();
            if (!requireAdmin()) return;
            const id = document.getElementById('phoneId').value || `PH-${Date.now().toString().slice(-4)}`;
            const brand = document.getElementById('phoneBrand').value;
            const model = document.getElementById('phoneModel').value;
            const condition = document.getElementById('phoneCondition').value;
            const battery = parseInt(document.getElementById('phoneBattery').value) || 100;
            const storage = document.getElementById('phoneStorage').value;
            const color = document.getElementById('phoneColor').value;
            const imei = document.getElementById('phoneImei').value;
            const currency = document.getElementById('phoneCurrency').value;
            const enteredPrice = parseFloat(document.getElementById('phonePrice').value) || 0;
            if (currency === 'USD' && dailyDollarRate <= 0) {
                showToast('Carga primero la cotización del dólar para guardar un precio en USD.');
                return;
            }
            const priceUsd = currency === 'USD' ? enteredPrice : null;
            const price = currency === 'USD' ? Math.round(enteredPrice * dailyDollarRate) : enteredPrice;
            const status = document.getElementById('phoneStatus').value;
            const issues = condition.includes('Usado') ? [...document.querySelectorAll('input[name="phoneIssues"]:checked')].map(input => input.value) : [];

            if (!validatePhoneImei()) {
                showToast('No se puede guardar: el IMEI ya está registrado.');
                return;
            }

            const existingIndex = PHONES.findIndex(p => p.id === id);
            const phoneObj = { ...PHONES[existingIndex], id, brand, model, condition, battery, storage, color, imei, price, priceUsd, currency, status, issues };

            const isUpdate = existingIndex > -1;
            try {
                await callSecureFunction('saveInventoryItem', {
                    id,
                    name: [brand, model, storage, condition].filter(Boolean).join(' '),
                    type: 'phone',
                    active: status === 'En Stock',
                    stock: status === 'En Stock' ? 1 : 0,
                    priceCents: Math.round(price * 100),
                    currency,
                    priceUsd,
                    expectedDollarRate: dailyDollarRate
                });
                if (isUpdate) {
                    PHONES[existingIndex] = phoneObj;
                } else {
                    PHONES.push(phoneObj);
                }
                await saveLocalState({ throwOnRemoteError: true });
            } catch (error) {
                console.error('No se pudo guardar el celular en el backend seguro:', error);
                showToast(getProductSaveErrorMessage(error));
                return;
            }
            renderDashboard();
            renderPhonesTable();
            showToast(isUpdate ? 'Ficha de smartphone actualizada.' : 'Smartphone registrado en el stock.');
            closePhoneModal();
        }

        function editPhone(id) {
            if (!requireAdmin()) return;
            const ph = PHONES.find(item => item.id === id);
            if (!ph) return;

            document.getElementById('phoneId').value = ph.id;
            document.getElementById('phoneBrand').value = ph.brand;
            document.getElementById('phoneModel').value = ph.model;
            document.getElementById('phoneCondition').value = ph.condition;
            renderPhoneIssueOptions(ph.issues || []);
            updatePhoneIssuesField();
            document.getElementById('phoneBattery').value = ph.battery;
            document.getElementById('phoneStorage').value = ph.storage;
            document.getElementById('phoneColor').value = ph.color;
            document.getElementById('phoneImei').value = ph.imei;
            document.getElementById('phoneCurrency').value = ph.currency || 'ARS';
            document.getElementById('phonePrice').value = ph.currency === 'USD' ? ph.priceUsd : ph.price;
            updatePhonePriceLabel();
            updatePhoneConvertedPrice();
            document.getElementById('phoneStatus').value = ph.status;

            document.getElementById('phoneModalTitle').textContent = 'Editar Unidad Smartphone';
            document.getElementById('phoneModal').classList.remove('hidden');
        }

        /* FIRESTORE + LOCAL FALLBACK PERSISTENCE */
        function sanitizeForFirestore(value) {
            if (Array.isArray(value)) return value.map(sanitizeForFirestore);
            if (value && typeof value === 'object') {
                return Object.fromEntries(Object.entries(value)
                    .filter(([, entry]) => entry !== undefined)
                    .map(([key, entry]) => [key, sanitizeForFirestore(entry)]));
            }
            return value;
        }

        async function saveLocalState({ throwOnRemoteError = false } = {}) {
            localStorage.setItem('bestore_internal_products', JSON.stringify(PRODUCTS));
            localStorage.setItem('bestore_internal_phones', JSON.stringify(PHONES));
            localStorage.setItem('bestore_internal_sales', JSON.stringify(SALES));
            localStorage.setItem('bestore_internal_clients', JSON.stringify(CLIENTS));
            localStorage.setItem('bestore_internal_suppliers', JSON.stringify(SUPPLIERS));
            localStorage.setItem('bestore_internal_cash_register', JSON.stringify(cashRegister));
            localStorage.setItem('bestore_internal_dollar_rate', String(dailyDollarRate));
            localStorage.setItem('bestore_internal_case_subcategories', JSON.stringify(CASE_SUBCATEGORIES));
            localStorage.setItem('bestore_internal_phone_issues', JSON.stringify(PHONE_ISSUES));

            if (!firebase.auth().currentUser) {
                if (throwOnRemoteError) {
                    const error = new Error('La sesión de Firebase venció.');
                    error.code = 'auth/no-current-user';
                    throw error;
                }
                return true;
            }

            try {
                const state = isAdmin()
                    ? {
                        version: DATA_VERSION,
                        products: PRODUCTS,
                        phones: PHONES,
                        sales: SALES,
                        clients: CLIENTS,
                        suppliers: SUPPLIERS,
                        categories: CATEGORIES,
                        caseSubcategories: CASE_SUBCATEGORIES,
                        phoneIssues: PHONE_ISSUES,
                        cashRegister,
                        dailyDollarRate
                    }
                    : { sales: SALES };
                const payload = sanitizeForFirestore({
                    ...state,
                    clientWriteId: createOperationId(),
                    updatedAt: firebase.firestore.FieldValue.serverTimestamp()
                });
                await db.runTransaction(async transaction => {
                    const snapshot = await transaction.get(appStateRef);
                    if (snapshot.exists && (snapshot.data().salesRevision || 0) !== loadedSalesRevision) {
                        const error = new Error('Una venta fue corregida en otro dispositivo. Vuelve a iniciar sesión antes de guardar cambios.');
                        error.code = 'state/stale-sales';
                        throw error;
                    }
                    if (isAdmin()) {
                        if (snapshot.exists && (snapshot.data().dailyDollarRate || 0) !== payload.dailyDollarRate) {
                            const error = new Error('La cotización cambió en otro dispositivo. Vuelve a iniciar sesión antes de guardar cambios.');
                            error.code = 'state/stale-dollar-rate';
                            throw error;
                        }
                        transaction.set(appStateRef, payload, { merge: true });
                    } else transaction.update(appStateRef, payload);
                });
            } catch (error) {
                console.error('No se pudo guardar el estado en Firestore:', error);
                if (error.code === 'state/stale-dollar-rate' || error.code === 'state/stale-sales') showToast(error.message);
                if (throwOnRemoteError) throw error;
                return false;
            }
            return true;
        }

        async function loadLocalState() {
            const p = localStorage.getItem('bestore_internal_products');
            const ph = localStorage.getItem('bestore_internal_phones');
            const s = localStorage.getItem('bestore_internal_sales');

            if (p) try { PRODUCTS = JSON.parse(p); } catch(e){}
            if (ph) try { PHONES = JSON.parse(ph); } catch(e){}
            if (s) try { SALES = JSON.parse(s); } catch(e){}
            const c = localStorage.getItem('bestore_internal_clients');
            if (c) try { CLIENTS = JSON.parse(c); } catch(e){}
            const suppliers = localStorage.getItem('bestore_internal_suppliers');
            if (suppliers) try { SUPPLIERS = JSON.parse(suppliers); } catch(e){}
            const cash = localStorage.getItem('bestore_internal_cash_register');
            if (cash) try { cashRegister = JSON.parse(cash); } catch(e){}
            const dollar = localStorage.getItem('bestore_internal_dollar_rate');
            if (dollar) dailyDollarRate = parseFloat(dollar) || 0;
            const caseSubcategories = localStorage.getItem('bestore_internal_case_subcategories');
            if (caseSubcategories) try { CASE_SUBCATEGORIES = JSON.parse(caseSubcategories); } catch(e){}
            const phoneIssues = localStorage.getItem('bestore_internal_phone_issues');
            if (phoneIssues) try { PHONE_ISSUES = JSON.parse(phoneIssues); } catch(e){}
            normalizeCaseSubcategories();

            try {
                const snapshot = await appStateRef.get();

                if (snapshot.exists && snapshot.data().version === DATA_VERSION) {
                    const remoteState = snapshot.data();
                    loadedSalesRevision = remoteState.salesRevision || 0;
                    PRODUCTS = remoteState.products || PRODUCTS;
                    PHONES = remoteState.phones || PHONES;
                    SALES = remoteState.sales || SALES;
                    CLIENTS = remoteState.clients || CLIENTS;
                    SUPPLIERS = remoteState.suppliers || SUPPLIERS;
                    CATEGORIES = remoteState.categories || CATEGORIES;
                    CASE_SUBCATEGORIES = remoteState.caseSubcategories || CASE_SUBCATEGORIES;
                    PHONE_ISSUES = remoteState.phoneIssues || PHONE_ISSUES;
                    normalizeCaseSubcategories();
                    cashRegister = remoteState.cashRegister || cashRegister;
                    dailyDollarRate = remoteState.dailyDollarRate || dailyDollarRate;
                    localStorage.setItem('bestore_internal_products', JSON.stringify(PRODUCTS));
                    localStorage.setItem('bestore_internal_phones', JSON.stringify(PHONES));
                    localStorage.setItem('bestore_internal_sales', JSON.stringify(SALES));
                    localStorage.setItem('bestore_internal_clients', JSON.stringify(CLIENTS));
                    localStorage.setItem('bestore_internal_suppliers', JSON.stringify(SUPPLIERS));
                    localStorage.setItem('bestore_internal_cash_register', JSON.stringify(cashRegister));
                    localStorage.setItem('bestore_internal_dollar_rate', String(dailyDollarRate));
                    localStorage.setItem('bestore_internal_case_subcategories', JSON.stringify(CASE_SUBCATEGORIES));
                    localStorage.setItem('bestore_internal_phone_issues', JSON.stringify(PHONE_ISSUES));
                } else if (snapshot.exists) {
                    const error = new Error('La versión de datos en Firebase no es compatible. No se modificaron los datos; solicita una revisión antes de continuar.');
                    error.code = 'state/incompatible-version';
                    throw error;
                }
            } catch (error) {
                if (error.code === 'state/incompatible-version') throw error;
                console.error('Firestore no disponible, se usara almacenamiento local:', error);
                showToast('No se pudo consultar Firebase. Se muestran únicamente los datos guardados en este dispositivo.');
            }
        }

        /* TOAST NOTIFICATION HELPERS */
        function showToast(message) {
            const container = document.getElementById('toastContainer');
            const toast = document.createElement('div');
            toast.className = 'bg-slate-900 border border-slate-700 text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-xl flex items-center gap-2 transform translate-y-4 opacity-0 transition duration-300 pointer-events-auto';
            toast.innerHTML = `<i class="fa-solid fa-circle-check text-emerald-400"></i> ${message}`;
            
            container.appendChild(toast);

            setTimeout(() => {
                toast.classList.remove('translate-y-4', 'opacity-0');
            }, 10);

            setTimeout(() => {
                toast.classList.add('opacity-0', 'translate-y-2');
                setTimeout(() => toast.remove(), 300);
            }, 3000);
        }
