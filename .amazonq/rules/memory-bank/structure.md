# Project Structure

## Directory Organization

```
E-commerce shiva/
├── admin/                  # Admin CRM interface
│   └── index.html         # Admin dashboard page
├── css/                   # Stylesheets
│   ├── style.css         # Public site styles
│   └── admin.css         # Admin panel styles
├── js/                    # JavaScript modules
│   ├── auth.js           # Authentication logic
│   ├── cart.js           # Shopping cart functionality
│   ├── data.js           # Mock data & localStorage initialization
│   ├── utils.js          # Helper functions and utilities
│   └── admin.js          # Admin panel logic
├── index.html             # Landing/home page
├── products.html          # Shop/catalog page
├── product-details.html   # Single product view
├── cart.html              # Shopping cart page
├── login.html             # User login page
├── register.html          # User registration page
└── README.md              # Project documentation
```

## Core Components

### HTML Pages (Public Site)
- **index.html**: Landing page with featured products and site introduction
- **products.html**: Complete product catalog with browsing functionality
- **product-details.html**: Detailed view of individual products with add-to-cart
- **cart.html**: Shopping cart with quantity management and checkout
- **login.html**: User authentication page
- **register.html**: New user registration form

### HTML Pages (Admin)
- **admin/index.html**: Admin dashboard with metrics, order management, and user lists

### JavaScript Modules
- **data.js**: Central data management - initializes mock products, admin user, and manages localStorage
- **auth.js**: Handles user registration, login, logout, and session management
- **cart.js**: Shopping cart operations - add, remove, update quantities, checkout
- **utils.js**: Shared utility functions used across the application
- **admin.js**: Admin-specific functionality - dashboard metrics, order status updates, user management

### Stylesheets
- **style.css**: Public site styling with CSS variables, responsive design, and modern aesthetics
- **admin.css**: Admin panel styling with dashboard layouts and data tables

## Architectural Patterns

### Client-Side MVC Pattern
- **Model**: localStorage acts as the data layer (products, users, orders, cart)
- **View**: HTML pages with dynamic content rendering via JavaScript
- **Controller**: JavaScript modules handle business logic and DOM manipulation

### Module Organization
- **Separation of Concerns**: Each JS file has a specific responsibility
- **Shared Utilities**: Common functions centralized in utils.js
- **Data Initialization**: Single source of truth in data.js for mock data

### Data Flow
1. **Initialization**: data.js populates localStorage on first load
2. **Authentication**: auth.js manages user sessions and access control
3. **Shopping**: cart.js handles product selection and checkout
4. **Admin**: admin.js reads orders/users and updates statuses
5. **Persistence**: All data stored in localStorage for session continuity

### Component Relationships
```
index.html ──┐
products.html ├──> data.js ──> localStorage
product-details.html ──┘         ↑
                                 │
cart.html ──> cart.js ───────────┤
                                 │
login.html ──┐                   │
register.html ├──> auth.js ──────┤
                                 │
admin/index.html ──> admin.js ───┘
```

## Key Design Decisions

### No Backend Required
- All data persistence handled via localStorage
- Mock data initialized on first application load
- Suitable for demo, prototype, or small-scale deployment

### Modular JavaScript
- Functionality split across focused modules
- Easy to maintain and extend individual features
- Clear dependencies between modules

### Responsive Design
- Mobile-first CSS approach
- Flexbox and Grid for layouts
- CSS variables for consistent theming

### Admin Separation
- Admin interface isolated in separate directory
- Distinct styling and functionality
- Protected by authentication checks
