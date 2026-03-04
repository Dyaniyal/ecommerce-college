document.addEventListener('DOMContentLoaded', () => {
    // Check Admin Auth
    const user = JSON.parse(localStorage.getItem('currentUser'));
    if (!user || user.role !== 'admin') {
        window.location.href = '../login.html';
        return;
    }

    // Navigation
    const links = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1); // remove #

            // Update active state
            links.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            sections.forEach(s => s.classList.remove('active'));
            document.getElementById(targetId).classList.add('active');

            refreshData();
        });
    });

    // Initial Load - default to dashboard
    links[0].click();
    refreshData();
});

function refreshData() {
    renderStats();
    renderOrders();
    renderUsers();
    renderMessages();
}

function renderStats() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');

    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);

    document.getElementById('stat-orders').textContent = orders.length;
    document.getElementById('stat-revenue').textContent = Utils.formatCurrency(totalRevenue);
    document.getElementById('stat-users').textContent = users.length;
    document.getElementById('stat-messages').textContent = messages.length;
}

function renderOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const tbody = document.getElementById('orders-table-body');
    tbody.innerHTML = '';

    orders.sort((a, b) => new Date(b.date) - new Date(a.date)).forEach(order => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>#${order.id.slice(-6).toUpperCase()}</td>
            <td>${Utils.formatDate(order.date)}</td>
            <td>${order.customerName || 'Guest'}</td>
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

function updateOrderStatus(orderId, newStatus) {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const orderIndex = orders.findIndex(o => o.id === orderId);

    if (orderIndex > -1) {
        orders[orderIndex].status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        renderOrders(); // Re-render to update badge color
        renderStats(); // Update stats if necessary
    }
}

function renderUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const tbody = document.getElementById('users-table-body');
    tbody.innerHTML = '';

    users.forEach(user => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${user.role}</td>
            <td>${user.id.substring(0, 8)}</td>
        `;
        tbody.appendChild(tr);
    });
}

function renderMessages() {
    const messages = JSON.parse(localStorage.getItem('messages') || '[]');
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

// Attach logout globally for the button
window.logoutAdmin = () => {
    localStorage.removeItem('currentUser');
    window.location.href = '../index.html';
};
