const Auth = {
    getUsers: () => JSON.parse(localStorage.getItem('users') || '[]'),

    register: (name, email, password) => {
        const users = Auth.getUsers();
        if (users.find(u => u.email === email)) {
            return { success: false, message: "Email already registered" };
        }

        const newUser = {
            id: Utils.generateId(),
            name,
            email,
            password,
            role: 'customer'
        };

        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        Auth.login(email, password);
        return { success: true };
    },

    login: (email, password) => {
        const users = Auth.getUsers();
        const user = users.find(u => u.email === email && u.password === password);

        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return { success: true, user };
        }
        return { success: false, message: "Invalid credentials" };
    },

    logout: () => {
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
    },

    getCurrentUser: () => {
        return JSON.parse(localStorage.getItem('currentUser'));
    },

    requireAuth: () => {
        if (!Auth.getCurrentUser()) {
            window.location.href = 'login.html';
        }
    },

    requireAdmin: () => {
        const user = Auth.getCurrentUser();
        if (!user || user.role !== 'admin') {
            window.location.href = '../login.html';
        }
    }
};

// Check for UI updates on load
document.addEventListener('DOMContentLoaded', () => {
    const user = Auth.getCurrentUser();
    const navLinks = document.querySelector('.nav-links');
    const authLink = document.getElementById('auth-link');

    if (navLinks && user) {
        // Change Login to Logout or Profile
        if (authLink) {
            authLink.innerHTML = `<a href="#" onclick="Auth.logout()" class="btn" style="padding: 0.5rem 1rem;">Logout (${user.name})</a>`;
            if (user.role === 'admin') {
                const adminLink = document.createElement('li');
                adminLink.innerHTML = `<a href="admin/index.html">Admin Panel</a>`;
                navLinks.appendChild(adminLink);
            }
        }
    }
});
