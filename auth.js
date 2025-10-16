// Authentication logic
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');

    // Login
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            const password = document.getElementById('loginPassword').value;
            const errorDiv = document.getElementById('loginError');

            // Get users from localStorage
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            const user = users.find(u => u.email === email && u.password === password);

            if (user) {
                setCurrentUser(user);
                window.location.href = 'index.html';
            } else {
                errorDiv.textContent = 'Pogrešan email ili lozinka';
                errorDiv.classList.remove('d-none');
            }
        });
    }

    // Signup
    if (signupForm) {
        signupForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('signupEmail').value;
            const password = document.getElementById('signupPassword').value;
            const passwordConfirm = document.getElementById('signupPasswordConfirm').value;
            const role = document.getElementById('signupRole').value;

            const errorDiv = document.getElementById('signupError');
            const successDiv = document.getElementById('signupSuccess');

            // Reset messages
            errorDiv.classList.add('d-none');
            successDiv.classList.add('d-none');

            // Validate
            if (password !== passwordConfirm) {
                errorDiv.textContent = 'Lozinke se ne poklapaju';
                errorDiv.classList.remove('d-none');
                return;
            }

            if (password.length < 6) {
                errorDiv.textContent = 'Lozinka mora imati najmanje 6 karaktera';
                errorDiv.classList.remove('d-none');
                return;
            }

            // Check if user exists
            const users = JSON.parse(localStorage.getItem('users') || '[]');
            if (users.find(u => u.email === email)) {
                errorDiv.textContent = 'Korisnik sa ovim emailom već postoji';
                errorDiv.classList.remove('d-none');
                return;
            }

           
            // Create user
            const newUser = {
            email: email,
            password: password,
            role: role, // 'local' ili 'tourist'
            createdAt: new Date().toISOString()
            };

            
            users.push(newUser);
            localStorage.setItem('users', JSON.stringify(users));

            // Auto login after signup
            setCurrentUser(newUser);
            
            // Show success and redirect
            successDiv.textContent = 'Registracija uspešna! Preusmeravamo vas...';
            successDiv.classList.remove('d-none');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1500);
        });
    }
});