# ERP Lite

A lightweight, client-side Enterprise Resource Planning (ERP) system built with pure HTML, Vue 3, and Tailwind CSS. Designed for small businesses and educational purposes. No backend required — all data persists in the browser's localStorage.

## 🚀 Live Demo

Deployed on Cloudflare Pages: **[https://erp-lite.pages.dev](https://erp-lite.pages.dev)**

## ✅ Features

| Module | Features |
|--------|----------|
| **Authentication** | Secure login with SHA-256 password hashing, role-based access (Admin/Manager/Staff), session persistence |
| **Dashboard** | KPI cards, revenue charts (Chart.js), top products overview |
| **Inventory** | Product CRUD, stock tracking, low-stock alerts, category filtering |
| **Sales Orders** | Create orders with multiple items, auto-calculate totals, deduct stock on order, status tracking |
| **Customers** | Customer directory, contact info, order history per customer |
| **Suppliers** | Supplier directory, contact management |
| **Reports** | Sales by category chart, order status distribution, low stock alerts |

## 📚 Use Case: Small Retail Business

**Company:** Sunrise Retail (fictional mid-size retailer)

### Scenario
Sunrise Retail sells electronics, furniture, clothing, and specialty food items across 3 physical stores and an online channel. They needed a simple system to:

1. **Track inventory** across all locations
2. **Manage sales orders** from both walk-in and online customers
3. **Monitor supplier relationships** for reordering
4. **Get alerts** when stock runs low
5. **View reports** on best-selling categories

### How ERP Lite Solves It

**Morning Routine:**
- Manager logs in, checks Dashboard for yesterday's revenue and low-stock alerts
- Reviews the Reports page to see which categories are trending

**Daily Operations:**
- Staff creates Sales Orders as customers purchase items
- System automatically deducts stock quantities
- When stock hits reorder level, product shows "Low Stock" warning

**Weekly Tasks:**
- Manager reviews all low-stock items
- Contacts suppliers (stored in Suppliers module) to place purchase orders
- Adds new products or updates prices as needed

**Decision Making:**
- Uses revenue chart to identify seasonal trends
- Uses category breakdown to decide which product lines to expand

## 📁 Demo Data Included

The system comes pre-loaded with realistic demo data:

### Products (8 items)
| Product | Category | Price | Stock |
|---------|----------|-------|-------|
| MacBook Pro 16" | Electronics | $2,499 | 12 |
| Ergonomic Office Chair | Furniture | $349 | 45 |
| Wireless Headphones | Electronics | $199 | 8 (low) |
| Cotton T-Shirt | Clothing | $29.99 | 200 |
| Organic Coffee Beans | Food | $18.50 | 3 (critical) |
| Cordless Drill Set | Tools | $129 | 25 |
| Standing Desk | Furniture | $599 | 18 |
| Smart Watch | Electronics | $399 | 30 |

### Customers (5)
- Acme Corporation
- GlobalTech Solutions
- Sunrise Retail
- Mountain Gear Co
- Urban Living Ltd (UK)

### Suppliers (4)
- TechSource Distributors (USA)
- Comfort Furniture Inc (USA)
- Organic Farms Collective (USA)
- Precision Tools GmbH (Germany)

### Orders (5)
Mix of Pending, Processing, Shipped, and Delivered orders with realistic totals.

## 🔐 Authentication

### Default Login
| Field | Value |
|-------|-------|
| Username | `admin` |
| Password | `admin123` |

### Roles
| Role | Permissions |
|------|-------------|
| **Admin** | Full access to all modules and user management |
| **Manager** | Can view reports, manage orders, products, customers |
| **Staff** | Can create orders, view inventory, manage customers |

Passwords are hashed using SHA-256 before storage. Sessions persist across browser restarts.

## 🌐 Architecture

```
ERP Lite
├── index.html          # Main SPA shell
├── css/
│   └── style.css       # Custom styles & animations
├── js/
│   └── app.js          # Vue 3 app + all business logic
└── README.md           # Documentation
```

### Tech Stack
- **Vue 3** (CDN) — Reactive UI framework
- **Tailwind CSS** (CDN) — Utility-first styling
- **Chart.js** (CDN) — Data visualization
- **Font Awesome** (CDN) — Icons
- **localStorage** — Client-side data persistence
- **Web Crypto API** — SHA-256 password hashing

### Why No Backend?
- **Instant deployment** — Any static host works
- **Zero maintenance** — No servers to manage
- **Privacy-first** — Data never leaves the browser
- **Educational** — Easy to understand and modify
- **Portable** — Works offline after first load

## 📝 Data Model

```
User
  ├── id
  ├── username
  ├── password_hash (SHA-256)
  └── role

Product
  ├── id
  ├── name
  ├── sku
  ├── category
  ├── price
  ├── stock_quantity
  └── reorder_level

Customer
  ├── id
  ├── name
  ├── email
  ├── phone
  └── address

Supplier
  ├── id
  ├── name
  ├── contact_person
  ├── email
  ├── phone
  └── address

Order
  ├── id
  ├── customer_id
  ├── order_date
  ├── status (Pending|Processing|Shipped|Delivered|Cancelled)
  ├── items[]
  ├──   ├── product_id
  ├──   └── quantity
  └── total_amount
```

## 🚀 Deployment

### Option 1: Cloudflare Pages (Recommended)
1. Fork/push this repo to GitHub
2. Connect repo to Cloudflare Pages
3. Set **Build command:** (none — static site)
4. Set **Output directory:** `/`
5. Deploy

### Option 2: Any Static Host
Simply upload the files to:
- Netlify
- Vercel
- GitHub Pages
- AWS S3
- Any web server

### Option 3: Local
Open `index.html` directly in a modern browser. No server needed.

## 🔧 Customization

### Adding New Product Categories
Edit the category `<select>` in `index.html`:
```html
<option value="YourCategory">Your Category</option>
```

### Changing Currency
Search and replace `$` with your currency symbol in `index.html`.

### Resetting Demo Data
Open browser DevTools → Application → Local Storage → Clear all, then refresh.

## 📝 License

MIT License — Free for personal and commercial use.

## 🤝 Credits

Built with Vue 3, Tailwind CSS, Chart.js, and Font Awesome.

---

*Written with Nyeker — AI assistant. Built for educational and small-business use.*
