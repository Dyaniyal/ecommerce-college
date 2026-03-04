window.API_URL = window.API_URL || 'http://localhost:3000/api';

const Auth = {
    getUsers: async () => {
        const res = await fetch(`${window.API_URL}/admin/users`, { credentials: 'include' });
        return await res.json();
    },

    register: async (name, email, password) => {
        const res = await fetch(`${window.API_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ name, email, password })
        });
        return await res.json();
    },

    login: async (email, password) => {
        const res = await fetch(`${window.API_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ email, password })
        });
        return await res.json();
    },

    logout: async () => {
        await fetch(`${window.API_URL}/auth/logout`, { method: 'POST', credentials: 'include' });
        window.location.href = 'index.html';
    },

    getCurrentUser: async () => {
        const res = await fetch(`${window.API_URL}/auth/current`, { credentials: 'include' });
        const data = await res.json();
        return data.user;
    },

    requireAuth: async () => {
        const user = await Auth.getCurrentUser();
        if (!user) {
            window.location.href = 'login.html';
        }
    },

    requireAdmin: async () => {
        const user = await Auth.getCurrentUser();
        if (!user || user.role !== 'admin') {
            window.location.href = '../login.html';
        }
    }
};

document.addEventListener('DOMContentLoaded', async () => {
    const user = await Auth.getCurrentUser();
    const navLinks = document.querySelector('.nav-links');
    const authLink = document.getElementById('auth-link');

    if (navLinks && user) {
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
