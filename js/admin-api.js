window.API_URL = window.API_URL || 'http://localhost:3000/api';

window.logoutAdmin = async () => {
    await fetch(`${window.API_URL}/auth/logout`, { method: 'POST', credentials: 'include' });
    window.location.href = '../index.html';
};

window.updateOrderStatus = async function(orderId, newStatus) {
    await fetch(`${window.API_URL}/admin/orders/${orderId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ status: newStatus })
    });
    renderOrders();
    renderStats();
};

document.addEventListener('DOMContentLoaded', async () => {
    try {
        await Auth.requireAdmin();
    } catch(e) {
        return;
    }
    
    const links = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);

            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');

            refreshData();
        });
    });

    links[0].click();
    refreshData();
});

async function refreshData() {
    await renderStats();
    await renderOrders();
    await renderUsers();
    await renderMessages();
}

async function renderStats() {
    const res = await fetch(`${window.API_URL}/admin/stats`, { credentials: 'include' });
    const stats = await res.json();

    document.getElementById('stat-orders').textContent = stats.orders;
    document.getElementById('stat-revenue').textContent = Utils.formatCurrency(stats.revenue);
    document.getElementById('stat-users').textContent = stats.users;
    document.getElementById('stat-messages').textContent = stats.messages;
}

async function renderOrders() {
    const res = await fetch(`${window.API_URL}/admin/orders`, { credentials: 'include' });
    const orders = await res.json();
    const tbody = document.getElementById('orders-table-body');
    tbody.innerHTML = '';

    orders.forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${order.id.slice(-6).toUpperCase()}</td>
            <td>${Utils.formatDate(order.date)}</td>
            <td>${order.customer_name || 'Guest'}</td>
            <td>${Utils.formatCurrency(order.total)}</td>
            <td><span class="badge status-${order.status.toLowerCase()}">${order.status}</span></td>
            <td>
                <select onchange="updateOrderStatus('${order.id}', this.value)">
                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="Delivered" ${order.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

async function renderUsers() {
    const res = await fetch(`${window.API_URL}/admin/users`, { credentials: 'include' });
    const users = await res.json();
    const tbody = document.getElementById('users-table-body');
    tbody.innerHTML = '';

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${user.id}</td>
        `;
        tbody.appendChild(tr);
    });
}

async function renderMessages() {
    const res = await fetch(`${window.API_URL}/admin/messages`, { credentials: 'include' });
    const messages = await res.json();
    const container = document.getElementById('messages-list');
    container.innerHTML = '';

    if (messages.length === 0) {
        container.innerHTML = '<p>No messages found.</p>';
        return;
    }

    messages.forEach(msg => {
        const div = document.createElement('div');
        div.className = 'message-card';
        div.innerHTML = `
            <h4>${msg.subject}</h4>
            <p><strong>From:</strong> ${msg.name} (${msg.email})</p>
            <p>${msg.message}</p>
            <small>${Utils.formatDate(msg.date)}</small>
        `;
        container.appendChild(div);
    });
}
