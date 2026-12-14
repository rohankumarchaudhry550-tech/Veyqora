// server/appsDatabase.js - Persistent Reactive Database for ALL Generated Mobile Apps
// Provides Real Disk-Backed CRUD, Dynamic Orders, Live Inventory, Cart State, and Analytics

import fs from 'fs-extra';
import path from 'path';
import { fileURLToPath } from 'url';
import { resolveItemImage } from './imageEngine.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const APPS_FILE = path.join(DATA_DIR, 'apps_database.json');
const ORDERS_FILE = path.join(DATA_DIR, 'orders.json');

fs.ensureDirSync(DATA_DIR);

let appsCache = null;
let ordersCache = null;

// 1. Load / Save Apps DB
export function loadAppsDb() {
  if (appsCache) return appsCache;
  try {
    if (fs.existsSync(APPS_FILE)) {
      const data = fs.readJsonSync(APPS_FILE);
      if (typeof data === 'object' && data !== null) {
        appsCache = data;
        return appsCache;
      }
    }
  } catch (err) {
    console.warn('[AppsDB] Could not read apps_database.json, initializing empty:', err.message);
  }
  appsCache = {};
  saveAppsDb();
  return appsCache;
}

export function saveAppsDb() {
  try {
    fs.ensureDirSync(DATA_DIR);
    fs.writeJsonSync(APPS_FILE, appsCache, { spaces: 2 });
  } catch (err) {
    console.error('[AppsDB] Failed to save apps database:', err.message);
  }
}

// 2. Load / Save Orders DB
export function loadOrdersDb() {
  if (ordersCache) return ordersCache;
  try {
    if (fs.existsSync(ORDERS_FILE)) {
      const data = fs.readJsonSync(ORDERS_FILE);
      if (Array.isArray(data)) {
        ordersCache = data;
        return ordersCache;
      }
    }
  } catch (err) {
    console.warn('[OrdersDB] Could not read orders.json, initializing empty:', err.message);
  }
  ordersCache = [];
  saveOrdersDb();
  return ordersCache;
}

export function saveOrdersDb() {
  try {
    fs.ensureDirSync(DATA_DIR);
    fs.writeJsonSync(ORDERS_FILE, ordersCache, { spaces: 2 });
  } catch (err) {
    console.error('[OrdersDB] Failed to save orders:', err.message);
  }
}

// 3. Application Registry Methods
export function saveApp(appData) {
  if (!appData || !appData.id) return null;
  const db = loadAppsDb();
  db[appData.id] = {
    ...appData,
    updatedAt: new Date().toISOString()
  };
  db['latest'] = db[appData.id];
  db['active'] = db[appData.id];
  saveAppsDb();
  return db[appData.id];
}

export function getApp(appId) {
  const db = loadAppsDb();
  if (appId === 'latest' || appId === 'active') {
    return db[appId] || Object.values(db)[0] || null;
  }
  return db[appId] || db['latest'] || null;
}

export function getAllApps() {
  const db = loadAppsDb();
  const list = [];
  const seenIds = new Set();
  for (const [key, app] of Object.entries(db)) {
    if (key !== 'latest' && key !== 'active' && app && app.id && !seenIds.has(app.id)) {
      seenIds.add(app.id);
      list.push(app);
    }
  }
  return list;
}

// 4. Catalog Items CRUD
export function getItems(appId, { q = '', category = 'All', sort = 'default' } = {}) {
  const app = getApp(appId);
  if (!app || !Array.isArray(app.items)) return [];

  let items = [...app.items];

  // Category filter
  if (category && category !== 'All') {
    items = items.filter(i => (i.category || '').toLowerCase() === category.toLowerCase());
  }

  // Search filter
  if (q && q.trim()) {
    const query = q.trim().toLowerCase();
    items = items.filter(i => 
      (i.name || '').toLowerCase().includes(query) ||
      (i.description || '').toLowerCase().includes(query) ||
      (i.category || '').toLowerCase().includes(query)
    );
  }

  // Sorting
  if (sort === 'price_asc') {
    items.sort((a, b) => (a.numericPrice || 0) - (b.numericPrice || 0));
  } else if (sort === 'price_desc') {
    items.sort((a, b) => (b.numericPrice || 0) - (a.numericPrice || 0));
  } else if (sort === 'rating') {
    items.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  }

  return items;
}

export function getItemById(appId, itemId) {
  const app = getApp(appId);
  if (!app || !Array.isArray(app.items)) return null;
  return app.items.find(i => String(i.id) === String(itemId)) || null;
}

export function createItem(appId, itemData) {
  const app = getApp(appId);
  if (!app) return null;

  if (!Array.isArray(app.items)) {
    app.items = [];
  }

  const numPrice = typeof itemData.price === 'number' 
    ? itemData.price 
    : parseFloat(String(itemData.price || '').replace(/[^0-9.]/g, '')) || 19.99;

  const newItem = {
    id: `item_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
    name: itemData.name || 'New Item',
    category: itemData.category || (app.categories?.[1] || 'Featured'),
    price: typeof itemData.price === 'string' && itemData.price.startsWith('$') ? itemData.price : `$${numPrice.toFixed(2)}`,
    numericPrice: numPrice,
    originalPrice: `$${(numPrice * 1.25).toFixed(2)}`,
    rating: itemData.rating || 5.0,
    reviewsCount: itemData.reviewsCount || 1,
    icon: itemData.icon || '✨',
    imageUrl: itemData.imageUrl || resolveItemImage(itemData.name, itemData.category || 'Featured', app.name),
    description: itemData.description || `Fresh addition to ${app.name} catalog.`,
    options: itemData.options || ['Standard'],
    stock: itemData.stock || 'In Stock',
    badge: itemData.badge || 'New'
  };

  app.items.unshift(newItem);
  saveApp(app);
  return newItem;
}

export function updateItem(appId, itemId, updates) {
  const app = getApp(appId);
  if (!app || !Array.isArray(app.items)) return null;

  const idx = app.items.findIndex(i => String(i.id) === String(itemId));
  if (idx === -1) return null;

  if (updates.price !== undefined) {
    const num = typeof updates.price === 'number' ? updates.price : parseFloat(String(updates.price).replace(/[^0-9.]/g, '')) || 0;
    updates.numericPrice = num;
    if (typeof updates.price === 'number') {
      updates.price = `$${num.toFixed(2)}`;
    }
  }

  app.items[idx] = { ...app.items[idx], ...updates };
  saveApp(app);
  return app.items[idx];
}

export function deleteItem(appId, itemId) {
  const app = getApp(appId);
  if (!app || !Array.isArray(app.items)) return null;

  const idx = app.items.findIndex(i => String(i.id) === String(itemId));
  if (idx === -1) return null;

  const removed = app.items.splice(idx, 1)[0];
  saveApp(app);
  return removed;
}

export function getCategories(appId) {
  const app = getApp(appId);
  if (!app) return ['All'];
  return app.categories || ['All', 'Featured', 'Popular'];
}

// 5. Promo Code Verification
export function verifyPromo(code) {
  const clean = (code || '').trim().toUpperCase();
  const validPromos = {
    'VEYQORA': { discount: 20, description: '20% Platform Launch Discount' },
    'SAVE20': { discount: 20, description: '20% Special Savings' },
    'SUPER20': { discount: 20, description: '20% Super Saver' },
    'WELCOME10': { discount: 10, description: '10% New User Welcome Discount' },
    'SAVE10': { discount: 10, description: '10% Quick Saver' },
    'FREEPASS': { discount: 15, description: '15% Fast Track Pass' }
  };

  if (validPromos[clean]) {
    return {
      success: true,
      valid: true,
      code: clean,
      discountPercent: validPromos[clean].discount,
      message: `${validPromos[clean].discount}% discount applied: ${validPromos[clean].description}`
    };
  }

  return {
    success: false,
    valid: false,
    error: 'Invalid promo code. Try "VEYQORA" for 20% off.'
  };
}

// 6. Orders Management & Live Tracking
export function createOrder(appId, { items, customer, promoCode, paymentMethod = 'UPI / Card' }) {
  if (!items || !Array.isArray(items) || items.length === 0) {
    throw new Error('Order must contain at least 1 item.');
  }

  const orders = loadOrdersDb();
  const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  let subtotal = 0;
  items.forEach(i => {
    const priceNum = i.numericPrice || parseFloat(String(i.price).replace(/[^0-9.]/g, '')) || 25;
    subtotal += priceNum * (i.qty || 1);
  });

  const promoCheck = verifyPromo(promoCode);
  const discountPercent = promoCheck.valid ? promoCheck.discountPercent : 0;
  const discountAmount = (subtotal * discountPercent) / 100;
  const deliveryFee = subtotal > 40 ? 0 : 2.99;
  const tax = (subtotal - discountAmount) * 0.08;
  const grandTotal = subtotal - discountAmount + deliveryFee + tax;

  const now = new Date();
  const newOrder = {
    id: orderId,
    appId,
    customer: customer || { name: 'Customer', email: 'user@example.com' },
    items,
    subtotal: Number(subtotal.toFixed(2)),
    discountAmount: Number(discountAmount.toFixed(2)),
    promoCode: promoCheck.valid ? promoCode.toUpperCase() : null,
    tax: Number(tax.toFixed(2)),
    deliveryFee: Number(deliveryFee.toFixed(2)),
    grandTotal: Number(grandTotal.toFixed(2)),
    total: Number(grandTotal.toFixed(2)),
    paymentMethod,
    status: 'In Kitchen / Processing',
    etaMinutes: 20,
    createdAt: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    createdTimestamp: now.toISOString(),
  };

  orders.unshift(newOrder);
  saveOrdersDb();
  return newOrder;
}

export function getOrdersByApp(appId) {
  const orders = loadOrdersDb();
  if (!appId || appId === 'all') return orders;
  return orders.filter(o => o.appId === appId);
}

export function getOrderById(orderId) {
  const orders = loadOrdersDb();
  return orders.find(o => o.id === orderId) || null;
}

export function updateOrderStatus(orderId, status) {
  const orders = loadOrdersDb();
  const idx = orders.findIndex(o => o.id === orderId);
  if (idx === -1) return null;

  orders[idx].status = status;
  orders[idx].updatedAt = new Date().toISOString();
  saveOrdersDb();
  return orders[idx];
}

// 7. App Analytics & Metrics
export function getAppAnalytics(appId) {
  const app = getApp(appId);
  const orders = getOrdersByApp(appId);
  const totalItems = app?.items?.length || 0;

  const gmv = orders.reduce((sum, o) => sum + (o.grandTotal || 0), 0);
  const avgOrderValue = orders.length > 0 ? (gmv / orders.length).toFixed(2) : '0.00';

  return {
    appId: app?.id || appId,
    appName: app?.name || 'Application',
    totalCatalogItems: totalItems,
    categoriesCount: app?.categories?.length || 0,
    totalOrdersPlaced: orders.length,
    grossMerchandiseValue: `$${gmv.toFixed(2)}`,
    averageOrderValue: `$${avgOrderValue}`,
    databaseStatus: 'healthy',
    syncMode: 'Persistent JSON Vault',
    lastSync: new Date().toISOString()
  };
}

// 8. Auto-Seed Templates into Persistent DB
export function seedTemplates(templatesList) {
  if (!Array.isArray(templatesList)) return;
  const db = loadAppsDb();
  let modified = false;

  for (const t of templatesList) {
    if (t && t.id && !db[t.id]) {
      db[t.id] = { ...t, seeded: true };
      modified = true;
    }
  }

  if (!db['latest'] && templatesList[0]) {
    db['latest'] = templatesList[0];
    db['active'] = templatesList[0];
    modified = true;
  }

  if (modified) {
    saveAppsDb();
  }
}
