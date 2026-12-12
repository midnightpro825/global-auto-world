document.addEventListener('DOMContentLoaded', function () {
    const form = document.getElementById('loginForm');
    if (!form) return;
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        if (!email || !password) { alert('Please fill in all fields.'); return; }
        localStorage.setItem('loggedInUser', JSON.stringify({ name: name || email.split('@')[0], email }));
        alert('Login successful!');
        window.location.href = 'shop.html';
    });
});
