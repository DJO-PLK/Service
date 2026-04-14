// ========== GESTION DES SECTIONS ==========
function switchToChoice() {
    hideAllSections();
    const choiceSection = document.getElementById('choiceSection');
    if (choiceSection) choiceSection.style.display = 'block';
}

function switchToLogin() {
    hideAllSections();
    const loginSection = document.getElementById('loginSection');
    if (loginSection) {
        loginSection.style.display = 'block';
        const loginForm = document.getElementById('loginForm');
        if (loginForm) loginForm.reset();
    }
}

function switchToRegister() {
    hideAllSections();
    const registerSection = document.getElementById('registerSection');
    if (registerSection) {
        registerSection.style.display = 'block';
        const registerForm = document.getElementById('registerForm');
        if (registerForm) registerForm.reset();
    }
}

function switchToForgotPassword() {
    hideAllSections();
    const forgotSection = document.getElementById('forgotPasswordSection');
    if (forgotSection) {
        forgotSection.style.display = 'block';
        const forgotForm = document.getElementById('forgotPasswordForm');
        if (forgotForm) forgotForm.reset();
    }
}

function hideAllSections() {
    const sections = ['choiceSection', 'loginSection', 'registerSection', 'forgotPasswordSection'];
    sections.forEach(id => {
        const section = document.getElementById(id);
        if (section) section.style.display = 'none';
    });
}

// ========== GESTION DE LA CONNEXION ==========
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    const users = JSON.parse(localStorage.getItem('bkServiceUsers') || '[]');
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);

    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        showNotification('✓ Connexion réussie! 🎉', false);
        setTimeout(() => window.location.href = 'accueil.html', 800);
    } else {
        showNotification('❌ Email ou mot de passe incorrect', true);
    }
}

// ========== GESTION DE L'INSCRIPTION ==========
function handleRegister(event) {
    event.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirm = document.getElementById('registerConfirm').value;

    if (!name || !email || !password || !confirm) {
        showNotification('❌ Tous les champs sont obligatoires', true);
        return;
    }

    if (password !== confirm) {
        showNotification('❌ Les mots de passe ne correspondent pas', true);
        return;
    }

    if (password.length < 6) {
        showNotification('❌ Le mot de passe doit contenir au moins 6 caractères', true);
        return;
    }

    const users = JSON.parse(localStorage.getItem('bkServiceUsers') || '[]');

    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        showNotification('❌ Cet email est déjà utilisé', true);
        return;
    }

    const newUser = {
        id: Date.now(),
        name: name,
        email: email,
        password: password,
        createdAt: new Date().toLocaleDateString('fr-FR')
    };

    users.push(newUser);
    localStorage.setItem('bkServiceUsers', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    showNotification('✓ Inscription réussie! Bienvenue chez BK Service! 🎉', false);

    setTimeout(() => window.location.href = 'accueil.html', 800);
}

// ========== RÉCUPÉRATION MOT DE PASSE ==========
function handleForgotPassword(event) {
    event.preventDefault();

    const email = document.getElementById('forgotEmail').value.trim().toLowerCase();

    const users = JSON.parse(localStorage.getItem('bkServiceUsers') || '[]');
    const user = users.find(u => u.email.toLowerCase() === email);

    if (!user) {
        showNotification('❌ Aucun compte associé à cet email', true);
        return;
    }

    // Afficher le mot de passe
    showNotification(`✓ Votre mot de passe est : ${user.password}`, false);

    // Réinitialiser le formulaire
    document.getElementById('forgotPasswordForm').reset();

    // Rediriger vers la connexion après 3 secondes
    setTimeout(() => {
        switchToLogin();
    }, 2000);
}

// ========== VÉRIFICATION ET AFFICHAGE UTILISATEUR ==========
function displayUserInfo() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        document.querySelectorAll('#userName').forEach(el => {
            el.textContent = currentUser.name;
        });

        document.querySelectorAll('#currentDate').forEach(el => {
            const today = new Date();
            const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            el.textContent = today.toLocaleDateString('fr-FR', options);
        });
    }
}

function checkUserConnected() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'djo.html';
        return false;
    }
    return currentUser;
}

// ========== DÉCONNEXION ==========
function logout() {
    if (confirm('Êtes-vous sûr de vouloir vous déconnecter?')) {
        localStorage.removeItem('currentUser');
        showNotification('✓ Déconnexion réussie', false);
        setTimeout(() => window.location.href = 'djo.html', 800);
    }
}

// ========== SYSTÈME DE NOTIFICATION ==========
function showNotification(message, isError = false) {
    const notification = document.getElementById('notification');
    if (!notification) return;

    notification.textContent = message;
    notification.classList.remove('error', 'show');
    if (isError) notification.classList.add('error');

    void notification.offsetWidth;
    notification.classList.add('show');

    setTimeout(() => notification.classList.remove('show'), 4000);
}

// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const currentPage = window.location.pathname;

    if (currentPage.includes('djo.html') || currentPage === '/') {
        if (currentUser) {
            window.location.href = 'accueil.html';
        } else {
            switchToChoice();
            initDemoData();
        }
    } else if (currentPage.includes('accueil.html') || currentPage.includes('enregistrement.html')) {
        checkUserConnected();
        displayUserInfo();
    }
});

function initDemoData() {
    const users = JSON.parse(localStorage.getItem('bkServiceUsers') || '[]');
    if (users.length === 0) {
        const demoUsers = [{
            id: 1,
            name: 'Jean Dupont',
            email: 'jean@example.com',
            password: 'demo123',
            createdAt: new Date().toLocaleDateString('fr-FR')
        }];
        localStorage.setItem('bkServiceUsers', JSON.stringify(demoUsers));
    }
}

// ========== GESTION DES ENREGISTREMENTS ==========
function saveRecord(formData) {
    const records = JSON.parse(localStorage.getItem('bkServiceRecords') || '[]');
    records.push(formData);
    localStorage.setItem('bkServiceRecords', JSON.stringify(records));
}

function getAllRecords() {
    return JSON.parse(localStorage.getItem('bkServiceRecords') || '[]');
}

function deleteRecordById(id) {
    const records = getAllRecords();
    const filtered = records.filter(r => r.id !== id);
    localStorage.setItem('bkServiceRecords', JSON.stringify(filtered));
}

function clearAllRecords() {
    localStorage.setItem('bkServiceRecords', JSON.stringify([]));
}