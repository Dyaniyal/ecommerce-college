# Cozy Crochet E-commerce Site

A simple, aesthetic e-commerce website for handmade crochet products, featuring a public shop and a private admin CRM. Built with HTML, CSS, and Vanilla JavaScript.

## Features

### Public Site
- **Responsive Design**: Beautiful, modern layout that works on desktop and mobile.
- **Product Catalog**: Browse featured and all products.
- **Product Details**: View detailed descriptions and images.
- **Shopping Cart**: Add items, adjust quantities, and checkout.
- **User Accounts**: Register and Login to persistence using `localStorage`.

### Admin CRM
- **Dashboard**: View key metrics (Total Orders, Revenue, Users).
- **Order Management**: View all orders and update their status (Pending -> Shipped -> Delivered).
- **User Management**: List registered users.
- **Messages**: (Mock) Interface to view contact form submissions.

## Setup & Usage

1. **Open the Project**: Simply open `index.html` in your browser. No server required (though recommended for best submodule handling).
2. **Initial Data**: On first load, the app will populate `localStorage` with:
   - Mock Products
   - Admin User

### Login Credentials

**Admin Account**:
- Email: ``
- Password: ``

**Customer Account**:
- You can register a new account on the `/register.html` page.

## File Structure

```
crochet-ecommerce/
├── admin/
│   └── index.html       # Admin Dashboard
├── css/
│   ├── style.css        # Public site styles
│   └── admin.css        # Admin panel styles
├── js/
│   ├── auth.js          # Authentication logic
│   ├── cart.js          # Shopping cart logic
│   ├── data.js          # Mock data & initialization
│   ├── utils.js         # Helper functions
│   └── admin.js         # Admin panel logic
├── index.html           # Landing page
├── products.html        # Shop page
├── product-details.html # Single product view
├── cart.html            # Shopping cart view
├── login.html           # Login page
├── register.html        # Registration page
└── README.md            # You are here
```

## Technologies
- HTML5
- CSS3 (Variables, Flexbox, Grid)
- Vanilla JavaScript (ES6+)
- LocalStorage (Mock Database)
