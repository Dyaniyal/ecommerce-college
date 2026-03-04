# Cozy Crochet - Node.js Setup Instructions

## Prerequisites
- Node.js (v14 or higher)
- MySQL (v5.7 or higher)

## Installation Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Database
Edit `.env` file with your MySQL credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=cozy_crochet
DB_PORT=3306
```

### 3. Create Database and Tables
Run the SQL schema file:
```bash
mysql -u root -p < database/schema.sql
```

Or manually in MySQL:
```bash
mysql -u root -p
source database/schema.sql
```

### 4. Create Admin User
After running schema, create admin user with hashed password:
```bash
# In MySQL
USE cozy_crochet;
INSERT INTO users (name, email, password, role) VALUES 
('Admin User', 'admin@cozycrochet.com', '$2a$10$YourHashedPasswordHere', 'admin');
```

To generate hashed password, run:
```bash
node -e "console.log(require('bcryptjs').hashSync('admin123', 10))"
```

### 5. Start Server
```bash
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

### 6. Access Application
- Frontend: http://localhost:3000
- Admin Panel: http://localhost:3000/admin

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- POST `/api/auth/logout` - Logout user
- GET `/api/auth/current` - Get current user

### Products
- GET `/api/products` - Get all products
- GET `/api/products/:id` - Get single product

### Orders
- POST `/api/orders` - Create new order
- GET `/api/orders` - Get all orders

### Admin (requires admin role)
- GET `/api/admin/stats` - Get dashboard statistics
- GET `/api/admin/orders` - Get all orders
- PUT `/api/admin/orders/:id` - Update order status
- GET `/api/admin/users` - Get all users
- GET `/api/admin/messages` - Get all messages

## Frontend Integration

The application now uses API calls instead of localStorage. Update your HTML files to use the new API-based JavaScript files:

Replace:
```html
<script src="js/data.js"></script>
<script src="js/auth.js"></script>
<script src="js/cart.js"></script>
<script src="js/admin.js"></script>
```

With:
```html
<script src="js/data-api.js"></script>
<script src="js/auth-api.js"></script>
<script src="js/cart-api.js"></script>
<script src="js/admin-api.js"></script>
```

## Default Credentials
- Email: admin@cozycrochet.com
- Password: admin123 (change after first login)
