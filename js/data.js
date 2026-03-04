const MOCK_PRODUCTS = [
    {
        id: 1,
        name: "Handmade Crochet Bee",
        price: 100.00,
        image: "https://media.istockphoto.com/id/1359859198/photo/knitted-toy-for-decorating-the-christmas-tree.jpg?s=2048x2048&w=is&k=20&c=ykL9Z4mZYTmuK1-DGv1whIb83G5ft6XwB1ymCBABdkc=",
        description: "A cute, soft yellow and black bee plushie. Perfect for gifts.",
        category: "Plushies",
        colors: ["Yellow/Black", "Pink/Black", "Blue/Black"]
    },
    {
        id: 2,
        name: "Cozy Granny Square Blanket",
        price: 999.00,
        image: "https://images.unsplash.com/photo-1641644785726-26ec66bfce73?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Vintage style granny square blanket in earth tones.",
        category: "Home",
        colors: ["Earth Tones", "Pastel", "Monochrome"]
    },
    {
        id: 3,
        name: "Boho Market Bag",
        price: 350.00,
        image: "https://plus.unsplash.com/premium_photo-1747054588078-696772a1b18d?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Reusable cotton market bag, durable and stylish.",
        category: "Accessories",
        colors: ["Beige", "Olive", "Navy"]
    },
    {
        id: 4,
        name: "Pastel Baby Booties",
        price: 500.00,
        image: "https://images.unsplash.com/photo-1610134142835-e1724e0ed53d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Soft yarn booties for newborns. Available in pink, blue, and mint.",
        category: "Baby",
        colors: ["Pink", "Blue", "Mint", "Yellow"]
    },
    {
        id: 5,
        name: "Crochet Cactus Plant",
        price: 850.00,
        image: "https://images.unsplash.com/photo-1630238083594-43d3846190d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "No water needed! A forever plant for your desk.",
        category: "Decor",
        colors: ["Green", "Dark Green"]
    },
    {
        id: 6,
        name: "Sunflower Coaster Set",
        price: 150.00,
        image: "https://media.istockphoto.com/id/2182617599/photo/crochet-granny-square-handmade-background-texture.jpg?s=2048x2048&w=is&k=20&c=-FM8BUOl7D3_5y8Znr9oZ4j0w0gfAcRV3C0Gt_Yuuoc=",
        description: "Set of 4 sunny coasters to brighten your coffee table.",
        category: "Home",
        colors: ["Yellow", "Orange", "Red"]
    }
];

const INIT_ADMIN = {
    id: 'admin_001',
    name: "Admin User",
    email: "",
    password: "", // In a real app, hash this!
    role: "admin"
};

// Initialize Logic
function initData() {
    // Always update products for development to see changes
    localStorage.setItem('products', JSON.stringify(MOCK_PRODUCTS));

    if (!localStorage.getItem('users')) {
        localStorage.setItem('users', JSON.stringify([INIT_ADMIN]));
    }

    if (!localStorage.getItem('orders')) {
        localStorage.setItem('orders', JSON.stringify([]));
    }

    if (!localStorage.getItem('messages')) {
        localStorage.setItem('messages', JSON.stringify([]));
    }
}

initData();
