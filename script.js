function showLogin() {
    document.getElementById('register-section').style.display = 'none';
    document.getElementById('login-section').style.display = 'block';
}

function showRegister() {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('register-section').style.display = 'block';
}

function register() {
    const user = document.getElementById('reg-username').value;
    const pass = document.getElementById('reg-password').value;
    
    if (user && pass) {
        localStorage.setItem(user, pass);
        alert("Registration successful!");
        showLogin();
    } else {
        alert("Please fill in all fields.");
    }
}

function login() {
    const user = document.getElementById('login-username').value;
    const pass = document.getElementById('login-password').value;
    
    if (localStorage.getItem(user) === pass) {
        showSecurePage();
    } else {
        alert("Invalid username or password.");
    }
}

function showSecurePage() {
    document.getElementById('login-section').style.display = 'none';
    document.getElementById('register-section').style.display = 'none';
    document.getElementById('secure-section').style.display = 'block';
}

function logout() {
    location.reload(); 
}