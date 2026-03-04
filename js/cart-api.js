window.API_URL = window.API_URL || 'http://localhost:3000/api';

const Cart = {
    getCart: () => {
        return JSON.parse(localStorage.getItem('cart') || '[]');
    },

    addItem: (product) => {
        const cart = Cart.getCart();
        const cartItemId = product.color ? `${product.id}-${product.color}` : `${product.id}`;

        const existingItem = cart.find(item => item.cartItemId === cartItemId || (!item.cartItemId && item.id === product.id && item.color === product.color));

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1, cartItemId });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        Cart.updateBadge();
        alert("Added to cart!");
    },

    removeItem: (cartItemId) => {
        let cart = Cart.getCart();
        cart = cart.filter(item => (item.cartItemId ? item.cartItemId !== cartItemId : item.id != cartItemId));
        localStorage.setItem('cart', JSON.stringify(cart));
        Cart.updateBadge();
    },

    updateQuantity: (cartItemId, change) => {
        const cart = Cart.getCart();
        const item = cart.find(i => (i.cartItemId ? i.cartItemId === cartItemId : i.id == cartItemId));
        if (item) {
            item.quantity += change;
            if (item.quantity <= 0) {
                Cart.removeItem(cartItemId);
                return;
            }
            localStorage.setItem('cart', JSON.stringify(cart));
            Cart.updateBadge();
        }
    },

    clearCart: () => {
        localStorage.removeItem('cart');
        Cart.updateBadge();
    },

    getTotal: () => {
        const cart = Cart.getCart();
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    },

    updateBadge: () => {
        const badge = document.getElementById('cart-count');
        if (badge) {
            const count = Cart.getCart().reduce((acc, item) => acc + item.quantity, 0);
            badge.textContent = count;
            badge.style.display = count > 0 ? 'block' : 'none';
        }
    },

    checkout: async (customerName) => {
        const cart = Cart.getCart();
        const total = Cart.getTotal();
        
        const res = await fetch(`${window.API_URL}/orders`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cart, total, customerName })
        });
        
        const result = await res.json();
        if (result.success) {
            Cart.clearCart();
        }
        return result;
    }
};

document.addEventListener('DOMContentLoaded', () => {
    Cart.updateBadge();
});
