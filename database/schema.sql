CREATE DATABASE IF NOT EXISTS cozy_crochet;
USE cozy_crochet;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('customer', 'admin') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS products (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image TEXT,
    description TEXT,
    category VARCHAR(100),
    colors JSON,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS orders (
    id VARCHAR(50) PRIMARY KEY,
    user_id INT,
    customer_name VARCHAR(255),
    total DECIMAL(10, 2) NOT NULL,
    status ENUM('Pending', 'Shipped', 'Delivered', 'Cancelled') DEFAULT 'Pending',
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS order_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    order_id VARCHAR(50),
    product_id INT,
    quantity INT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    color VARCHAR(100),
    FOREIGN KEY (order_id) REFERENCES orders(id) ON DELETE CASCADE,
    FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(255),
    message TEXT NOT NULL,
    date TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO products (name, price, image, description, category, colors) VALUES
('Handmade Crochet Bee', 100.00, 'https://media.istockphoto.com/id/1359859198/photo/knitted-toy-for-decorating-the-christmas-tree.jpg?s=2048x2048&w=is&k=20&c=ykL9Z4mZYTmuK1-DGv1whIb83G5ft6XwB1ymCBABdkc=', 'A cute, soft yellow and black bee plushie. Perfect for gifts.', 'Plushies', '["Yellow/Black", "Pink/Black", "Blue/Black"]'),
('Cozy Granny Square Blanket', 999.00, 'https://images.unsplash.com/photo-1641644785726-26ec66bfce73?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Vintage style granny square blanket in earth tones.', 'Home', '["Earth Tones", "Pastel", "Monochrome"]'),
('Boho Market Bag', 350.00, 'https://plus.unsplash.com/premium_photo-1747054588078-696772a1b18d?q=80&w=736&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Reusable cotton market bag, durable and stylish.', 'Accessories', '["Beige", "Olive", "Navy"]'),
('Pastel Baby Booties', 500.00, 'https://images.unsplash.com/photo-1610134142835-e1724e0ed53d?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'Soft yarn booties for newborns. Available in pink, blue, and mint.', 'Baby', '["Pink", "Blue", "Mint", "Yellow"]'),
('Crochet Cactus Plant', 850.00, 'https://images.unsplash.com/photo-1630238083594-43d3846190d7?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 'No water needed! A forever plant for your desk.', 'Decor', '["Green", "Dark Green"]'),
('Sunflower Coaster Set', 150.00, 'https://media.istockphoto.com/id/2182617599/photo/crochet-granny-square-handmade-background-texture.jpg?s=2048x2048&w=is&k=20&c=-FM8BUOl7D3_5y8Znr9oZ4j0w0gfAcRV3C0Gt_Yuuoc=', 'Set of 4 sunny coasters to brighten your coffee table.', 'Home', '["Yellow", "Orange", "Red"]');
