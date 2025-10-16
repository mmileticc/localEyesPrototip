
const user = getCurrentUser();
const area = document.getElementById('localActionArea');

if (!user) {
    area.innerHTML = `
    <a href="auth.html#signup" class="btn btn-primary btn-lg">
        Registruj se kao Lokalac
    </a>
    <p class="mt-3 text-muted">Već imaš nalog? <a href="auth.html#login">Prijavi se</a></p>
    `;
} else if (user.role === 'local') {
    area.innerHTML = `
    <a href="local-dashboard.html" class="btn btn-success btn-lg">
        Idi na svoj Dashboard
    </a>
    <p class="mt-3 text-muted">Već si registrovan kao lokalac!</p>
    `;
} else {
    area.innerHTML = `
    <button id="becomeLocalBtn" class="btn btn-warning btn-lg">
        Postani Lokalac Sada
    </button>
    <p class="mt-3 text-muted">Ovo će tvoju ulogu promeniti u lokalca.</p>
    `;

    document.getElementById('becomeLocalBtn').addEventListener('click', () => {
    user.role = 'local';
    setCurrentUser(user);
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const index = users.findIndex(u => u.email === user.email);
    if (index > -1) {
        users[index].role = 'local';
        localStorage.setItem('users', JSON.stringify(users));
    }
    alert('Sada si lokalac! 🎉');
    window.location.href = 'local-dashboard.html';
    });
}
