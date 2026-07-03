const { createApp } = Vue;

// Crypto helper for password hashing
async function hashPassword(password) {
  const encoder = new TextEncoder();
  const data = encoder.encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function formatDate(date = new Date()) {
  return date.toISOString().split('T')[0];
}

// Demo Data
const DEMO_USERS = [
  { id: 'u1', username: 'admin', password_hash: '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', role: 'admin' },
];

const DEMO_PRODUCTS = [
  { id: 'p1', name: 'MacBook Pro 16"', sku: 'MBP-16-001', category: 'Electronics', price: 2499.00, stock_quantity: 12, reorder_level: 5 },
  { id: 'p2', name: 'Ergonomic Office Chair', sku: 'FUR-CH-002', category: 'Furniture', price: 349.00, stock_quantity: 45, reorder_level: 10 },
  { id: 'p3', name: 'Wireless Headphones', sku: 'ELE-WH-003', category: 'Electronics', price: 199.00, stock_quantity: 8, reorder_level: 15 },
  { id: 'p4', name: 'Cotton T-Shirt', sku: 'CLT-TS-004', category: 'Clothing', price: 29.99, stock_quantity: 200, reorder_level: 50 },
  { id: 'p5', name: 'Organic Coffee Beans', sku: 'FOD-CF-005', category: 'Food', price: 18.50, stock_quantity: 3, reorder_level: 10 },
  { id: 'p6', name: 'Cordless Drill Set', sku: 'TOL-DR-006', category: 'Tools', price: 129.00, stock_quantity: 25, reorder_level: 8 },
  { id: 'p7', name: 'Standing Desk', sku: 'FUR-SD-007', category: 'Furniture', price: 599.00, stock_quantity: 18, reorder_level: 5 },
  { id: 'p8', name: 'Smart Watch', sku: 'ELE-SW-008', category: 'Electronics', price: 399.00, stock_quantity: 30, reorder_level: 10 },
];

const DEMO_CUSTOMERS = [
  { id: 'c1', name: 'Acme Corporation', email: 'procurement@acme.com', phone: '+1-555-0101', address: '123 Business Ave, New York, NY' },
  { id: 'c2', name: 'GlobalTech Solutions', email: 'orders@globaltech.io', phone: '+1-555-0102', address: '456 Innovation Dr, San Francisco, CA' },
  { id: 'c3', name: 'Sunrise Retail', email: 'buying@sunriseretail.com', phone: '+1-555-0103', address: '789 Commerce St, Chicago, IL' },
  { id: 'c4', name: 'Mountain Gear Co', email: 'wholesale@mountaingear.com', phone: '+1-555-0104', address: '321 Outdoor Way, Denver, CO' },
  { id: 'c5', name: 'Urban Living Ltd', email: 'contact@urbanliving.co', phone: '+44-20-7946-0958', address: '10 Downing St, London, UK' },
];

const DEMO_SUPPLIERS = [
  { id: 's1', name: 'TechSource Distributors', contact_person: 'John Miller', email: 'sales@techsource.com', phone: '+1-555-0201', address: '100 Warehouse Blvd, Austin, TX' },
  { id: 's2', name: 'Comfort Furniture Inc', contact_person: 'Sarah Chen', email: 'orders@comfortfurniture.com', phone: '+1-555-0202', address: '200 Factory Rd, High Point, NC' },
  { id: 's3', name: 'Organic Farms Collective', contact_person: 'Maria Garcia', email: 'supply@organicfarms.net', phone: '+1-555-0203', address: '300 Rural Route 5, Modesto, CA' },
  { id: 's4', name: 'Precision Tools GmbH', contact_person: 'Hans Weber', email: 'export@precisiontools.de', phone: '+49-89-123456', address: 'Industriestr. 50, Munich, Germany' },
];

const DEMO_ORDERS = [
  {
    id: 'O-1001',
    customer_id: 'c1',
    order_date: '2026-06-28',
    status: 'Delivered',
    items: [
      { product_id: 'p1', quantity: 2 },
      { product_id: 'p3', quantity: 5 },
    ],
    total_amount: 5993.00,
  },
  {
    id: 'O-1002',
    customer_id: 'c2',
    order_date: '2026-06-29',
    status: 'Shipped',
    items: [
      { product_id: 'p2', quantity: 10 },
      { product_id: 'p7', quantity: 3 },
    ],
    total_amount: 5287.00,
  },
  {
    id: 'O-1003',
    customer_id: 'c3',
    order_date: '2026-06-29',
    status: 'Processing',
    items: [
      { product_id: 'p4', quantity: 50 },
      { product_id: 'p8', quantity: 10 },
    ],
    total_amount: 5494.50,
  },
  {
    id: 'O-1004',
    customer_id: 'c4',
    order_date: '2026-06-30',
    status: 'Pending',
    items: [
      { product_id: 'p6', quantity: 8 },
      { product_id: 'p5', quantity: 20 },
    ],
    total_amount: 1402.00,
  },
  {
    id: 'O-1005',
    customer_id: 'c5',
    order_date: '2026-06-30',
    status: 'Pending',
    items: [
      { product_id: 'p1', quantity: 1 },
      { product_id: 'p2', quantity: 2 },
      { product_id: 'p3', quantity: 3 },
    ],
    total_amount: 3643.00,
  },
];

// Data Store
const DataStore = {
  get(key) {
    const data = localStorage.getItem(`erp_${key}`);
    return data ? JSON.parse(data) : null;
  },
  set(key, value) {
    localStorage.setItem(`erp_${key}`, JSON.stringify(value));
  },
  init() {
    if (!this.get('users')) {
      this.set('users', DEMO_USERS);
    }
    if (!this.get('products')) {
      this.set('products', DEMO_PRODUCTS);
    }
    if (!this.get('customers')) {
      this.set('customers', DEMO_CUSTOMERS);
    }
    if (!this.get('suppliers')) {
      this.set('suppliers', DEMO_SUPPLIERS);
    }
    if (!this.get('orders')) {
      this.set('orders', DEMO_ORDERS);
    }
  },
};

// Initialize data
DataStore.init();

// Vue App
createApp({
  data() {
    return {
      isAuthenticated: false,
      currentUser: null,
      authMode: 'login',
      authError: '',
      loginForm: { username: '', password: '' },
      registerForm: { username: '', password: '', role: 'staff' },
      currentView: 'dashboard',
      today: formatDate(),
      
      // Data
      users: DataStore.get('users'),
      products: DataStore.get('products'),
      customers: DataStore.get('customers'),
      suppliers: DataStore.get('suppliers'),
      orders: DataStore.get('orders'),
      
      // Search/Filters
      searchQuery: '',
      categoryFilter: '',
      orderSearch: '',
      customerSearch: '',
      supplierSearch: '',
      
      // Modals
      showProductModal: false,
      showOrderModal: false,
      showCustomerModal: false,
      showSupplierModal: false,
      
      // Forms
      editingProduct: null,
      productForm: { name: '', sku: '', category: 'Electronics', price: 0, stock_quantity: 0, reorder_level: 0 },
      
      editingCustomer: null,
      customerForm: { name: '', email: '', phone: '', address: '' },
      
      editingSupplier: null,
      supplierForm: { name: '', contact_person: '', email: '', phone: '', address: '' },
      
      orderForm: { customer_id: '', items: [{ product_id: '', quantity: 1 }], status: 'Pending' },
      
      // Charts
      revenueChart: null,
      categoryChart: null,
      statusChart: null,
    };
  },
  
  computed: {
    filteredProducts() {
      let result = this.products;
      if (this.searchQuery) {
        const q = this.searchQuery.toLowerCase();
        result = result.filter(p => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
      }
      if (this.categoryFilter) {
        result = result.filter(p => p.category === this.categoryFilter);
      }
      return result;
    },
    filteredOrders() {
      if (!this.orderSearch) return this.orders;
      const q = this.orderSearch.toLowerCase();
      return this.orders.filter(o => {
        const customer = this.customers.find(c => c.id === o.customer_id);
        return o.id.toLowerCase().includes(q) || (customer && customer.name.toLowerCase().includes(q));
      });
    },
    filteredCustomers() {
      if (!this.customerSearch) return this.customers;
      const q = this.customerSearch.toLowerCase();
      return this.customers.filter(c => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
    },
    filteredSuppliers() {
      if (!this.supplierSearch) return this.suppliers;
      const q = this.supplierSearch.toLowerCase();
      return this.suppliers.filter(s => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
    },
    totalRevenue() {
      return this.orders.reduce((sum, o) => sum + o.total_amount, 0);
    },
    topProducts() {
      return [...this.products].sort((a, b) => b.price - a.price).slice(0, 5);
    },
    lowStockProducts() {
      return this.products.filter(p => p.stock_quantity <= p.reorder_level);
    },
  },
  
  mounted() {
    const session = localStorage.getItem('erp_session');
    if (session) {
      try {
        const parsed = JSON.parse(session);
        const user = this.users.find(u => u.id === parsed.userId);
        if (user) {
          this.currentUser = user;
          this.isAuthenticated = true;
          this.$nextTick(() => this.initCharts());
        }
      } catch (e) {
        localStorage.removeItem('erp_session');
      }
    }
  },
  
  watch: {
    currentView(newVal) {
      if (newVal === 'dashboard' || newVal === 'reports') {
        this.$nextTick(() => this.initCharts());
      }
    },
  },
  
  methods: {
    // Auth
    async handleLogin() {
      this.authError = '';
      const hash = await hashPassword(this.loginForm.password);
      const user = this.users.find(u => u.username === this.loginForm.username && u.password_hash === hash);
      if (user) {
        this.currentUser = user;
        this.isAuthenticated = true;
        localStorage.setItem('erp_session', JSON.stringify({ userId: user.id, timestamp: Date.now() }));
        this.$nextTick(() => this.initCharts());
      } else {
        this.authError = 'Invalid username or password. Try admin / admin123';
      }
    },
    
    async handleRegister() {
      this.authError = '';
      if (this.users.find(u => u.username === this.registerForm.username)) {
        this.authError = 'Username already exists';
        return;
      }
      const hash = await hashPassword(this.registerForm.password);
      const newUser = {
        id: generateId(),
        username: this.registerForm.username,
        password_hash: hash,
        role: this.registerForm.role,
      };
      this.users.push(newUser);
      DataStore.set('users', this.users);
      this.authMode = 'login';
      this.authError = 'Account created! Please sign in.';
    },
    
    toggleAuthMode() {
      this.authMode = this.authMode === 'login' ? 'register' : 'login';
      this.authError = '';
    },
    
    logout() {
      this.isAuthenticated = false;
      this.currentUser = null;
      localStorage.removeItem('erp_session');
      this.currentView = 'dashboard';
    },
    
    // Helpers
    formatNumber(num) {
      return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    },
    
    getStockStatus(product) {
      if (product.stock_quantity === 0) return { label: 'Out of Stock', class: 'bg-red-100 text-red-700' };
      if (product.stock_quantity <= product.reorder_level) return { label: 'Low Stock', class: 'bg-yellow-100 text-yellow-700' };
      return { label: 'In Stock', class: 'bg-green-100 text-green-700' };
    },
    
    getOrderStatusClass(status) {
      const map = {
        'Pending': 'bg-yellow-100 text-yellow-700',
        'Processing': 'bg-blue-100 text-blue-700',
        'Shipped': 'bg-purple-100 text-purple-700',
        'Delivered': 'bg-green-100 text-green-700',
        'Cancelled': 'bg-red-100 text-red-700',
      };
      return map[status] || 'bg-gray-100 text-gray-700';
    },
    
    getCustomerName(id) {
      const c = this.customers.find(c => c.id === id);
      return c ? c.name : 'Unknown';
    },
    
    getCustomerOrderCount(customerId) {
      return this.orders.filter(o => o.customer_id === customerId).length;
    },
    
    // Product CRUD
    openProductModal(product = null) {
      if (product) {
        this.editingProduct = product;
        this.productForm = { ...product };
      } else {
        this.editingProduct = null;
        this.productForm = { name: '', sku: '', category: 'Electronics', price: 0, stock_quantity: 0, reorder_level: 0 };
      }
      this.showProductModal = true;
    },
    
    saveProduct() {
      if (this.editingProduct) {
        const idx = this.products.findIndex(p => p.id === this.editingProduct.id);
        if (idx !== -1) {
          this.products[idx] = { ...this.productForm, id: this.editingProduct.id };
        }
      } else {
        this.products.push({ ...this.productForm, id: generateId() });
      }
      DataStore.set('products', this.products);
      this.showProductModal = false;
    },
    
    deleteProduct(id) {
      if (confirm('Delete this product?')) {
        this.products = this.products.filter(p => p.id !== id);
        DataStore.set('products', this.products);
      }
    },
    
    // Order CRUD
    openOrderModal() {
      this.orderForm = { customer_id: this.customers[0]?.id || '', items: [{ product_id: this.products[0]?.id || '', quantity: 1 }], status: 'Pending' };
      this.showOrderModal = true;
    },
    
    addOrderItem() {
      this.orderForm.items.push({ product_id: this.products[0]?.id || '', quantity: 1 });
    },
    
    removeOrderItem(index) {
      this.orderForm.items.splice(index, 1);
    },
    
    saveOrder() {
      const items = this.orderForm.items.filter(i => i.product_id && i.quantity > 0);
      if (items.length === 0) return;
      
      const total = items.reduce((sum, item) => {
        const product = this.products.find(p => p.id === item.product_id);
        return sum + (product ? product.price * item.quantity : 0);
      }, 0);
      
      const newOrder = {
        id: `O-${1000 + this.orders.length + 1}`,
        customer_id: this.orderForm.customer_id,
        order_date: formatDate(),
        status: this.orderForm.status,
        items: items.map(i => ({ product_id: i.product_id, quantity: i.quantity })),
        total_amount: Math.round(total * 100) / 100,
      };
      
      // Deduct stock
      items.forEach(item => {
        const product = this.products.find(p => p.id === item.product_id);
        if (product) {
          product.stock_quantity -= item.quantity;
        }
      });
      
      this.orders.unshift(newOrder);
      DataStore.set('orders', this.orders);
      DataStore.set('products', this.products);
      this.showOrderModal = false;
    },
    
    viewOrder(order) {
      const customer = this.customers.find(c => c.id === order.customer_id);
      const items = order.items.map(i => {
        const p = this.products.find(prod => prod.id === i.product_id);
        return `${p?.name || 'Unknown'} x${i.quantity}`;
      }).join('\n');
      alert(`Order ${order.id}\nCustomer: ${customer?.name || 'Unknown'}\nDate: ${order.order_date}\nStatus: ${order.status}\nTotal: $${order.total_amount}\n\nItems:\n${items}`);
    },
    
    // Customer CRUD
    openCustomerModal(customer = null) {
      if (customer) {
        this.editingCustomer = customer;
        this.customerForm = { ...customer };
      } else {
        this.editingCustomer = null;
        this.customerForm = { name: '', email: '', phone: '', address: '' };
      }
      this.showCustomerModal = true;
    },
    
    saveCustomer() {
      if (this.editingCustomer) {
        const idx = this.customers.findIndex(c => c.id === this.editingCustomer.id);
        if (idx !== -1) {
          this.customers[idx] = { ...this.customerForm, id: this.editingCustomer.id };
        }
      } else {
        this.customers.push({ ...this.customerForm, id: generateId() });
      }
      DataStore.set('customers', this.customers);
      this.showCustomerModal = false;
    },
    
    deleteCustomer(id) {
      if (confirm('Delete this customer?')) {
        this.customers = this.customers.filter(c => c.id !== id);
        DataStore.set('customers', this.customers);
      }
    },
    
    // Supplier CRUD
    openSupplierModal(supplier = null) {
      if (supplier) {
        this.editingSupplier = supplier;
        this.supplierForm = { ...supplier };
      } else {
        this.editingSupplier = null;
        this.supplierForm = { name: '', contact_person: '', email: '', phone: '', address: '' };
      }
      this.showSupplierModal = true;
    },
    
    saveSupplier() {
      if (this.editingSupplier) {
        const idx = this.suppliers.findIndex(s => s.id === this.editingSupplier.id);
        if (idx !== -1) {
          this.suppliers[idx] = { ...this.supplierForm, id: this.editingSupplier.id };
        }
      } else {
        this.suppliers.push({ ...this.supplierForm, id: generateId() });
      }
      DataStore.set('suppliers', this.suppliers);
      this.showSupplierModal = false;
    },
    
    deleteSupplier(id) {
      if (confirm('Delete this supplier?')) {
        this.suppliers = this.suppliers.filter(s => s.id !== id);
        DataStore.set('suppliers', this.suppliers);
      }
    },
    
    // Charts
    initCharts() {
      this.$nextTick(() => {
        this.initRevenueChart();
        this.initCategoryChart();
        this.initStatusChart();
      });
    },
    
    initRevenueChart() {
      const ctx = document.getElementById('revenueChart');
      if (!ctx) return;
      if (this.revenueChart) this.revenueChart.destroy();
      
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
      const data = [12500, 15200, 11800, 18900, 22100, 19800];
      
      this.revenueChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: months,
          datasets: [{
            label: 'Revenue ($)',
            data: data,
            borderColor: '#1e40af',
            backgroundColor: 'rgba(30, 64, 175, 0.1)',
            fill: true,
            tension: 0.4,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#f3f4f6' } },
            x: { grid: { display: false } },
          },
        },
      });
    },
    
    initCategoryChart() {
      const ctx = document.getElementById('categoryChart');
      if (!ctx) return;
      if (this.categoryChart) this.categoryChart.destroy();
      
      const categories = {};
      this.orders.forEach(order => {
        order.items.forEach(item => {
          const product = this.products.find(p => p.id === item.product_id);
          if (product) {
            categories[product.category] = (categories[product.category] || 0) + (product.price * item.quantity);
          }
        });
      });
      
      this.categoryChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: Object.keys(categories),
          datasets: [{
            data: Object.values(categories),
            backgroundColor: ['#1e40af', '#059669', '#d97706', '#dc2626', '#7c3aed'],
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { position: 'bottom' } },
        },
      });
    },
    
    initStatusChart() {
      const ctx = document.getElementById('statusChart');
      if (!ctx) return;
      if (this.statusChart) this.statusChart.destroy();
      
      const statusCounts = {};
      this.orders.forEach(o => {
        statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
      });
      
      this.statusChart = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: Object.keys(statusCounts),
          datasets: [{
            label: 'Orders',
            data: Object.values(statusCounts),
            backgroundColor: ['#fbbf24', '#3b82f6', '#a855f7', '#22c55e', '#ef4444'],
            borderRadius: 6,
          }],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { stepSize: 1 } },
            x: { grid: { display: false } },
          },
        },
      });
    },
  },
}).mount('#app');
