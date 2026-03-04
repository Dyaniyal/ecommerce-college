window.API_URL = window.API_URL || 'http://localhost:3000/api';

async function loadProducts() {
    const res = await fetch(`${window.API_URL}/products`);
    const products = await res.json();
    localStorage.setItem('products', JSON.stringify(products));
    return products;
}

async function initData() {
    await loadProducts();
}

initData();
