function checkAuth() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const currentUrl = window.location.href;
    const isRegisterPage = currentUrl.includes('register.html');
    const isLoginPage = currentUrl.includes('login.html');

    if (!isLoggedIn && !isRegisterPage && !isLoginPage) {
        window.location.href = 'login.html';
    }
}

checkAuth();

function updateUserInfo() {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    const user = JSON.parse(localStorage.getItem('user'));
    const userAccountDiv = document.getElementById('user-account');

    if (userAccountDiv && isLoggedIn && user) {
        userAccountDiv.innerHTML = `<span class="font-bold text-gold mr-2 text-xs md:text-sm">Hi, ${user.name}</span> <i class="fas fa-sign-out-alt text-gray-400 hover:text-dark"></i>`;
        userAccountDiv.href = "#";
        userAccountDiv.onclick = (e) => {
            e.preventDefault();
            if(confirm('Đăng xuất?')) {
                localStorage.removeItem('isLoggedIn');
                window.location.href = 'login.html';
            }
        };
    }
}

const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value;
        const email = document.getElementById('reg-email').value;
        const pass = document.getElementById('reg-pass').value;
        localStorage.setItem('user', JSON.stringify({ name, email, pass }));
        alert('Đăng ký thành công! Hãy đăng nhập.');
        window.location.href = 'login.html';
    });
}

const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value;
        const pass = document.getElementById('login-pass').value;
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (storedUser && storedUser.email === email && storedUser.pass === pass) {
            localStorage.setItem('isLoggedIn', 'true');
            alert('Đăng nhập thành công!');
            window.location.href = 'index.html';
        } else {
             if (email === 'admin@gmail.com' && pass === '123') {
                 localStorage.setItem('isLoggedIn', 'true');
                 localStorage.setItem('user', JSON.stringify({name: 'Admin VIP', email: email}));
                 window.location.href = 'index.html';
            } else {
                alert('Sai thông tin đăng nhập!');
            }
        }
    });
}