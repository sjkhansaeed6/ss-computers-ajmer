const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Admin Credentials (Change in production or via env vars)
const ADMIN_USER = process.env.ADMIN_USER || 'admin';
const ADMIN_PASS = process.env.ADMIN_PASS || 'ssajmer@2026';

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Ensure local data directory & initial catalog exist for instant zero-config startup
const DATA_DIR = path.join(__dirname, 'data');
const PRODUCTS_FILE = path.join(DATA_DIR, 'products.json');
const INQUIRIES_FILE = path.join(DATA_DIR, 'inquiries.json');

if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const defaultProducts = [
  {
    id: 1,
    category: 'Laptop',
    brand: 'Dell',
    title: 'Dell Latitude 5420 Business Laptop',
    specs: 'Intel Core i5 11th Gen | 16GB DDR4 RAM | 512GB NVMe SSD | 14" FHD Anti-Glare | Windows 11 Pro',
    condition_type: 'Refurbished',
    mrp: 52000,
    selling_price: 24500,
    stock_qty: 8,
    image_url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
    is_featured: true
  },
  {
    id: 2,
    category: 'Laptop',
    brand: 'HP',
    title: 'HP EliteBook 840 G8',
    specs: 'Intel Core i7 11th Gen | 16GB RAM | 512GB SSD | Backlit Keyboard | Fingerprint | Metal Body',
    condition_type: 'Refurbished',
    mrp: 68000,
    selling_price: 29900,
    stock_qty: 5,
    image_url: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=600&q=80',
    is_featured: true
  },
  {
    id: 3,
    category: 'Laptop',
    brand: 'Lenovo',
    title: 'Lenovo ThinkPad T14 Gen 2',
    specs: 'AMD Ryzen 5 Pro 5650U | 16GB RAM | 256GB NVMe SSD | 14" IPS Display | Military-Grade Build',
    condition_type: 'Refurbished',
    mrp: 55000,
    selling_price: 23500,
    stock_qty: 10,
    image_url: 'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=600&q=80',
    is_featured: true
  },
  {
    id: 4,
    category: 'Laptop',
    brand: 'Apple',
    title: 'Apple MacBook Air M1 (2020)',
    specs: 'Apple M1 Chip (8-Core CPU) | 8GB Unified RAM | 256GB SSD | 13.3" Retina Display | Space Grey',
    condition_type: 'Refurbished',
    mrp: 82900,
    selling_price: 44500,
    stock_qty: 3,
    image_url: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80',
    is_featured: true
  },
  {
    id: 5,
    category: 'Desktop',
    brand: 'HP',
    title: 'HP ProDesk 600 G6 Tiny Mini PC',
    specs: 'Intel Core i5 10th Gen | 8GB RAM | 256GB NVMe SSD | Ultra-Compact Form Factor | Wi-Fi + BT',
    condition_type: 'Refurbished',
    mrp: 34000,
    selling_price: 14800,
    stock_qty: 12,
    image_url: 'https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=600&q=80',
    is_featured: false
  },
  {
    id: 6,
    category: 'Desktop',
    brand: 'Custom Build',
    title: 'SS Ryzen 5 Office & Tally Workstation',
    specs: 'AMD Ryzen 5 5600G | 16GB DDR4 | 500GB NVMe | 22" Full HD IPS Monitor + Keyboard & Mouse Combo',
    condition_type: 'Brand New',
    mrp: 38500,
    selling_price: 31999,
    stock_qty: 6,
    image_url: 'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=600&q=80',
    is_featured: true
  },
  {
    id: 7,
    category: 'Component',
    brand: 'Crucial',
    title: 'Crucial P3 500GB PCIe M.2 2280 NVMe SSD',
    specs: 'Read speeds up to 3500MB/s | 5-Year Manufacturer Warranty | Ideal for Laptop/PC Upgrade',
    condition_type: 'Brand New',
    mrp: 4500,
    selling_price: 2950,
    stock_qty: 25,
    image_url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=600&q=80',
    is_featured: false
  },
  {
    id: 8,
    category: 'Accessory',
    brand: 'Logitech',
    title: 'Logitech MK270r Wireless Keyboard & Mouse',
    specs: '2.4GHz Nano Receiver | Spill-Resistant Design | 36-Month Keyboard Battery Life',
    condition_type: 'Brand New',
    mrp: 2195,
    selling_price: 1450,
    stock_qty: 18,
    image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80',
    is_featured: false
  }
];

if (!fs.existsSync(PRODUCTS_FILE)) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(defaultProducts, null, 2));
}
if (!fs.existsSync(INQUIRIES_FILE)) {
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify([], null, 2));
}

function readProducts() {
  return JSON.parse(fs.readFileSync(PRODUCTS_FILE, 'utf8'));
}

function writeProducts(products) {
  fs.writeFileSync(PRODUCTS_FILE, JSON.stringify(products, null, 2));
}

// Simple Token Auth Middleware for Admin Control Panel
const ACTIVE_TOKENS = new Set();

function requireAdmin(req, res, next) {
  const token = req.headers['x-admin-token'];
  if (!token || !ACTIVE_TOKENS.has(token)) {
    return res.status(401).json({ error: 'Unauthorized. Please log in to Control Panel.' });
  }
  next();
}

// --- API ROUTES ---

// Admin Login
app.post('/api/admin/login', (req, res) => {
  const { username, password } = req.body;
  if (username === ADMIN_USER && password === ADMIN_PASS) {
    const token = Buffer.from(`${username}:${Date.now()}:${Math.random()}`).toString('base64');
    ACTIVE_TOKENS.add(token);
    return res.json({ success: true, token });
  }
  return res.status(401).json({ success: false, error: 'Invalid username or password' });
});

// Get All Products (Public Storefront + Admin)
app.get('/api/products', (req, res) => {
  try {
    let products = readProducts();
    const { category, condition, search } = req.query;
    if (category && category !== 'All') {
      products = products.filter(p => p.category.toLowerCase() === category.toLowerCase());
    }
    if (condition && condition !== 'All') {
      products = products.filter(p => p.condition_type.toLowerCase() === condition.toLowerCase());
    }
    if (search) {
      const q = search.toLowerCase();
      products = products.filter(p =>
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.specs.toLowerCase().includes(q)
      );
    }
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load products' });
  }
});

// Add New Product (Admin Only)
app.post('/api/products', requireAdmin, (req, res) => {
  try {
    const products = readProducts();
    const nextId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    const newProduct = {
      id: nextId,
      category: req.body.category || 'Laptop',
      brand: req.body.brand || 'Generic',
      title: req.body.title,
      specs: req.body.specs || '',
      condition_type: req.body.condition_type || 'Refurbished',
      mrp: parseFloat(req.body.mrp) || 0,
      selling_price: parseFloat(req.body.selling_price) || 0,
      stock_qty: parseInt(req.body.stock_qty, 10) || 1,
      image_url: req.body.image_url || 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=600&q=80',
      is_featured: Boolean(req.body.is_featured)
    };
    products.unshift(newProduct);
    writeProducts(products);
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add item' });
  }
});

// Update Product / Change Price / Stock (Admin Only)
app.put('/api/products/:id', requireAdmin, (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    const products = readProducts();
    const idx = products.findIndex(p => p.id === id);
    if (idx === -1) return res.status(404).json({ error: 'Product not found' });

    const existing = products[idx];
    products[idx] = {
      ...existing,
      category: req.body.category !== undefined ? req.body.category : existing.category,
      brand: req.body.brand !== undefined ? req.body.brand : existing.brand,
      title: req.body.title !== undefined ? req.body.title : existing.title,
      specs: req.body.specs !== undefined ? req.body.specs : existing.specs,
      condition_type: req.body.condition_type !== undefined ? req.body.condition_type : existing.condition_type,
      mrp: req.body.mrp !== undefined ? parseFloat(req.body.mrp) : existing.mrp,
      selling_price: req.body.selling_price !== undefined ? parseFloat(req.body.selling_price) : existing.selling_price,
      stock_qty: req.body.stock_qty !== undefined ? parseInt(req.body.stock_qty, 10) : existing.stock_qty,
      image_url: req.body.image_url !== undefined ? req.body.image_url : existing.image_url,
      is_featured: req.body.is_featured !== undefined ? Boolean(req.body.is_featured) : existing.is_featured
    };
    writeProducts(products);
    res.json(products[idx]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update product' });
  }
});

// Delete Product (Admin Only)
app.delete('/api/products/:id', requireAdmin, (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    let products = readProducts();
    const initialLen = products.length;
    products = products.filter(p => p.id !== id);
    if (products.length === initialLen) return res.status(404).json({ error: 'Product not found' });
    writeProducts(products);
    res.json({ success: true, deletedId: id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete product' });
  }
});

// Save Customer Inquiry
app.post('/api/inquiries', (req, res) => {
  try {
    const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf8'));
    const entry = {
      id: inquiries.length + 1,
      customer_name: req.body.customer_name,
      phone: req.body.phone,
      product_title: req.body.product_title || 'General Inquiry',
      message: req.body.message || '',
      created_at: new Date().toISOString()
    };
    inquiries.unshift(entry);
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2));
    res.status(201).json({ success: true, inquiry: entry });
  } catch (err) {
    res.status(500).json({ error: 'Could not save inquiry' });
  }
});

app.get('/api/inquiries', requireAdmin, (req, res) => {
  const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf8'));
  res.json(inquiries);
});

app.listen(PORT, () => {
  console.log(`====================================================`);
  console.log(`  SS Computers Ajmer Storefront & Control Panel`);
  console.log(`  Storefront:    http://localhost:${PORT}`);
  console.log(`  Control Panel: http://localhost:${PORT}/admin.html`);
  console.log(`====================================================`);
});
