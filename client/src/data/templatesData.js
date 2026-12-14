// client/src/data/templatesData.js
// Curated Directory of 55+ Production-Grade Flutter & Express Mobile App Templates

export const TEMPLATES_DATA = [
  // --- 1. FOOD & DRINK (6 Templates) ---
  {
    id: 'food_delivery',
    slug: 'cravedash',
    name: 'CraveDash Delivery',
    tagline: 'Artisan Wood-Fired Pizza, Wagyu Burgers & Live Order Tracking',
    category: 'Food & Drink',
    icon: '🍔',
    badge: 'Popular',
    accentColor: '#EA580C',
    screens: ['Home Feed', 'Product Detail', 'Interactive Cart', 'Live GPS Tracking', 'User Profile', 'Checkout Screen'],
    endpoints: [
      { method: 'GET', path: '/api/v1/restaurants/catalog' },
      { method: 'GET', path: '/api/v1/menu/items' },
      { method: 'POST', path: '/api/v1/orders/checkout' },
      { method: 'GET', path: '/api/v1/orders/:id/track' }
    ],
    dbTables: ['restaurants', 'menu_items', 'orders', 'order_items', 'customers'],
    initialPrompt: 'Build a production-grade food delivery application with artisan pizza and burgers, category filtering, cart counter, order tracking with real-time ETA, and Express REST backend.',
    tags: ['Food Delivery', 'Live GPS', 'Cart & Orders', 'Express REST'],
    stats: { users: '48.2k', rating: '4.9', compileSpeed: '1.2s' },
    overview: 'Full-featured gourmet restaurant marketplace featuring interactive dish modifiers, real-time courier geo-tracking, and cart session persistence.'
  },
  {
    id: 'artisan_cafe',
    slug: 'roastbrew',
    name: 'Roast & Brew Artisan Coffee',
    tagline: 'Specialty Espresso Orders, Roast Customization & Digital Loyalty Cards',
    category: 'Food & Drink',
    icon: '☕',
    badge: 'Lifestyle',
    accentColor: '#D97706',
    screens: ['Cafe Menu', 'Roast & Milk Customizer', 'Order Tray & Pickup Time', 'Stamp Loyalty Rewards', 'Store Locator', 'Past Receipts'],
    endpoints: [
      { method: 'GET', path: '/api/v1/cafe/menu' },
      { method: 'POST', path: '/api/v1/orders/pickup' },
      { method: 'GET', path: '/api/v1/loyalty/stamps' },
      { method: 'GET', path: '/api/v1/stores/nearby' }
    ],
    dbTables: ['beverages', 'customizations', 'loyalty_accounts', 'pickup_orders'],
    initialPrompt: 'Design a boutique coffee shop mobile ordering app with custom oat milk/syrup toggles, 8-stamp digital loyalty card with free coffee unlocks, and Express order queue.',
    tags: ['Coffee', 'Loyalty Stamps', 'In-Store Pickup', 'Custom Modifiers'],
    stats: { users: '26.4k', rating: '4.92', compileSpeed: '1.0s' },
    overview: 'Specialty third-wave coffee ordering suite with barista dispatch queues, bean origin stories, and digital punchcard rewards.'
  },
  {
    id: 'sushi_bar',
    slug: 'tokyosushi',
    name: 'Tokyo Roll Sushi & Ramen',
    tagline: 'Fresh Nigiri Platters, Tonkotsu Ramen & Table Reservation',
    category: 'Food & Drink',
    icon: '🍣',
    badge: 'Trending',
    accentColor: '#DC2626',
    screens: ['Omakase Menu', 'Roll Builder', 'Table Reservation', 'Chef Specials', 'Order Summary', 'Dining Review'],
    endpoints: [
      { method: 'GET', path: '/api/v1/sushi/rolls' },
      { method: 'POST', path: '/api/v1/reservations/book' },
      { method: 'GET', path: '/api/v1/specials/today' }
    ],
    dbTables: ['rolls', 'tables', 'reservations', 'sushi_orders'],
    initialPrompt: 'Create a Japanese sushi bar and ramen restaurant app with table reservation time slots, custom roll creator, allergen filters, and SQLite table state.',
    tags: ['Sushi', 'Ramen', 'Table Booking', 'Allergen Filters'],
    stats: { users: '19.7k', rating: '4.88', compileSpeed: '1.1s' },
    overview: 'High-end Japanese culinary dining portal with interactive seat layout reservations, omakase recommendations, and instant billing.'
  },
  {
    id: 'bakery_sweet',
    slug: 'lecroissant',
    name: 'Le Petit Croissant & Bakery',
    tagline: 'Artisan Sourdough, French Pastries & Morning Pre-orders',
    category: 'Food & Drink',
    icon: '🥐',
    badge: 'Artisan',
    accentColor: '#B45309',
    screens: ['Bake Schedule', 'Pastry Showcase', 'Morning Basket', 'Custom Cake Order', 'Order Confirmation'],
    endpoints: [
      { method: 'GET', path: '/api/v1/bakery/fresh-bakes' },
      { method: 'POST', path: '/api/v1/orders/preorder' },
      { method: 'GET', path: '/api/v1/cakes/catalogue' }
    ],
    dbTables: ['bakes', 'pastries', 'preorders', 'customers'],
    initialPrompt: 'Build a boutique bakery pre-order application with daily oven countdowns, custom tier cake builder, and morning pickup scheduling.',
    tags: ['Bakery', 'Pre-Orders', 'Fresh Bakes', 'Cake Designer'],
    stats: { users: '15.2k', rating: '4.91', compileSpeed: '1.0s' },
    overview: 'Oven-timed bakery ordering platform with morning pickup timers, flour hydration calculators, and bespoke wedding cake customizers.'
  },
  {
    id: 'cocktail_lounge',
    slug: 'velvetlounge',
    name: 'Velvet Sip Cocktail Speakeasy',
    tagline: 'Mixology Recipes, Secret Menu Access & Bar Tab Ordering',
    category: 'Food & Drink',
    icon: '🍸',
    badge: 'Nightlife',
    accentColor: '#7C3AED',
    screens: ['Cocktail Catalog', 'Flavor Profile Finder', 'Secret Speakeasy Pass', 'Open Bar Tab', 'Mixologist Profile'],
    endpoints: [
      { method: 'GET', path: '/api/v1/drinks/catalog' },
      { method: 'POST', path: '/api/v1/tab/add-item' },
      { method: 'GET', path: '/api/v1/speakeasy/code' }
    ],
    dbTables: ['cocktails', 'ingredients', 'bar_tabs', 'passcodes'],
    initialPrompt: 'Develop a craft cocktail bar app with spirit flavor wheel search, digital open bar tab calculator with tip splits, and daily secret speakeasy password.',
    tags: ['Mixology', 'Bar Tab', 'Cocktails', 'Speakeasy Pass'],
    stats: { users: '12.8k', rating: '4.85', compileSpeed: '1.2s' },
    overview: 'Moody mixology guide and in-seat bar tab management tool featuring ABV calculation and spirit profile radar charts.'
  },
  {
    id: 'organic_grocery',
    slug: 'greengrove',
    name: 'GreenGrove Organic Grocery',
    tagline: 'Farm-to-Doorstep Produce, Pantry Staples & Recurring Subscriptions',
    category: 'Food & Drink',
    icon: '🥑',
    badge: 'Eco',
    accentColor: '#16A34A',
    screens: ['Aisle Browser', 'Farm Origin Map', 'Weekly Produce Box', 'Smart Grocery Cart', 'Eco Delivery Scheduler'],
    endpoints: [
      { method: 'GET', path: '/api/v1/produce/inventory' },
      { method: 'POST', path: '/api/v1/subscriptions/create' },
      { method: 'GET', path: '/api/v1/farms/certified' }
    ],
    dbTables: ['produce', 'farms', 'grocery_carts', 'subscriptions'],
    initialPrompt: 'Create a local organic grocery mobile app with certified farm origins, weekly CSA fruit/vegetable recurring subscription boxes, and weight-based pricing.',
    tags: ['Organic', 'Groceries', 'Farm-to-Table', 'Subscriptions'],
    stats: { users: '34.6k', rating: '4.89', compileSpeed: '1.3s' },
    overview: 'Sustainable agricultural produce store supporting unit pricing by gram/pound, farmer verification stories, and weekly recurring veggie boxes.'
  },

  // --- 2. FINTECH & WEB3 (6 Templates) ---
  {
    id: 'crypto_vault',
    slug: 'hypertrade',
    name: 'HyperTrade Crypto & Web3',
    tagline: 'Real-time Bitcoin/Solana Tickers, Portfolio Analytics & Asset Staking',
    category: 'Fintech & Web3',
    icon: '📈',
    badge: 'Fintech',
    accentColor: '#059669',
    screens: ['Portfolio Watchlist', 'Token Candlestick Chart', 'Instant Swap', 'Staking Ledger', 'Security Vault', 'Transaction History'],
    endpoints: [
      { method: 'GET', path: '/api/v1/crypto/ticker' },
      { method: 'GET', path: '/api/v1/wallet/balance' },
      { method: 'POST', path: '/api/v1/trade/swap' },
      { method: 'GET', path: '/api/v1/vault/history' }
    ],
    dbTables: ['wallets', 'crypto_assets', 'transactions', 'staking_positions'],
    initialPrompt: 'Create a high-frequency crypto trading and asset vault app with live price sparklines, portfolio percentage balance, instant token swaps, and encrypted SQLite storage.',
    tags: ['Crypto', 'Web3', 'Trading', 'Candlestick'],
    stats: { users: '72.4k', rating: '4.95', compileSpeed: '1.4s' },
    overview: 'Institutional-grade crypto portfolio tracking interface with high-refresh sparkline charts, slippage tolerance settings, and multi-token balance cards.'
  },
  {
    id: 'neobank_mobile',
    slug: 'zenithbank',
    name: 'Zenith NeoBank & Debit Card',
    tagline: 'Zero-fee Checking, Virtual Visa Cards & Instant Peer-to-Peer Transfers',
    category: 'Fintech & Web3',
    icon: '💳',
    badge: 'Banking',
    accentColor: '#2563EB',
    screens: ['Accounts Overview', 'Virtual Card Controls', 'Send Money Flow', 'Monthly Spending Breakdown', 'Savings Vaults', 'Card Freeze Security'],
    endpoints: [
      { method: 'GET', path: '/api/v1/banking/accounts' },
      { method: 'POST', path: '/api/v1/transfers/send' },
      { method: 'POST', path: '/api/v1/cards/toggle-freeze' },
      { method: 'GET', path: '/api/v1/analytics/monthly' }
    ],
    dbTables: ['accounts', 'cards', 'transfers', 'vaults', 'spending_categories'],
    initialPrompt: 'Build a modern digital banking app with 1-tap card lock/freeze, peer-to-peer contacts money sending, round-up savings vaults, and category spending donut graphs.',
    tags: ['NeoBank', 'Debit Card', 'P2P Transfer', 'Savings Vaults'],
    stats: { users: '94.1k', rating: '4.93', compileSpeed: '1.5s' },
    overview: 'Next-gen fintech mobile bank application featuring 1-tap biometric locks, instant CVV reveals, and auto-sorting round-up spare change vaults.'
  },
  {
    id: 'budget_tracker',
    slug: 'flowbudget',
    name: 'FlowBudget Expense & Splitter',
    tagline: 'Automated Receipt Scanning, Group Bill Splits & Monthly Budgets',
    category: 'Fintech & Web3',
    icon: '💰',
    badge: 'Budgeting',
    accentColor: '#10B981',
    screens: ['Dashboard Budget', 'Add Expense Sheet', 'Group Bill Splitter', 'Category Limits', 'Export PDF/CSV'],
    endpoints: [
      { method: 'GET', path: '/api/v1/expenses/summary' },
      { method: 'POST', path: '/api/v1/expenses/new' },
      { method: 'POST', path: '/api/v1/groups/split-bill' }
    ],
    dbTables: ['expenses', 'categories', 'budgets', 'split_groups'],
    initialPrompt: 'Design a clean personal finance tracker app with 50/30/20 budget envelope gauges, group bill split calculator with custom shares, and recurring bills calendar.',
    tags: ['Expenses', 'Bill Split', 'Envelopes', 'Budget'],
    stats: { users: '58.3k', rating: '4.90', compileSpeed: '1.1s' },
    overview: 'Comprehensive budgeting solution with automated transaction categorization, group expense settlement math, and monthly rollover analytics.'
  },
  {
    id: 'stock_trader',
    slug: 'alphasecurities',
    name: 'AlphaSecurities Fractional Stocks',
    tagline: 'NASDAQ/NYSE Shares, Dollar-Cost Averaging & Earnings Calendar',
    category: 'Fintech & Web3',
    icon: '📊',
    badge: 'Equities',
    accentColor: '#0284C7',
    screens: ['Stock Market Heatmap', 'Company Fundamentals & P/E', 'Recurring Buy Order', 'Dividends Tracker', 'Watchlist Feed'],
    endpoints: [
      { method: 'GET', path: '/api/v1/stocks/quotes' },
      { method: 'POST', path: '/api/v1/orders/execute' },
      { method: 'GET', path: '/api/v1/dividends/upcoming' }
    ],
    dbTables: ['stocks', 'orders', 'portfolio_holdings', 'dividends'],
    initialPrompt: 'Create a zero-commission stock investing mobile app with fractional share purchasing, company quarterly earnings calendar, and real-time P&L percent badges.',
    tags: ['Stocks', 'Equities', 'Fractional Shares', 'Earnings'],
    stats: { users: '43.9k', rating: '4.87', compileSpeed: '1.4s' },
    overview: 'Full-featured equity trading mobile portal with real-time quote feeds, dividend reinvestment logic, and interactive interactive volume charts.'
  },
  {
    id: 'freelance_invoice',
    slug: 'soloinvoice',
    name: 'SoloInvoice & Tax Estimator',
    tagline: 'Instant Client Invoicing, Stripe Payments & Quarterly Tax Reserve',
    category: 'Fintech & Web3',
    icon: '🧾',
    badge: 'Freelance',
    accentColor: '#6366F1',
    screens: ['Invoice Generator', 'Client Directory', 'Payment Link QR', 'Tax Reserve Meter', 'Overdue Tracker'],
    endpoints: [
      { method: 'GET', path: '/api/v1/invoices/all' },
      { method: 'POST', path: '/api/v1/invoices/generate-pdf' },
      { method: 'GET', path: '/api/v1/tax/quarterly-estimate' }
    ],
    dbTables: ['invoices', 'clients', 'line_items', 'payments'],
    initialPrompt: 'Develop a contractor and freelancer invoicing app with multi-currency line items, automated reminder push notifications, and automated tax withholding calculation.',
    tags: ['Invoicing', 'Freelancers', 'Tax Reserve', 'PDF Export'],
    stats: { users: '29.7k', rating: '4.91', compileSpeed: '1.2s' },
    overview: 'Professional business ledger for independent contractors featuring 1-click PDF invoice generation, client payment status tracking, and estimated tax calculators.'
  },
  {
    id: 'real_estate_invest',
    slug: 'propvault',
    name: 'PropVault Fractional Real Estate',
    tagline: 'Invest in Rental Properties with ₹5,000 & Earn Monthly Yield',
    category: 'Fintech & Web3',
    icon: '🏢',
    badge: 'Real Estate',
    accentColor: '#0D9488',
    screens: ['Property Catalog', 'Yield & Cap Rate Calculator', 'Tokenized Share Purchase', 'Monthly Rental Payouts', 'Legal Deed Viewer'],
    endpoints: [
      { method: 'GET', path: '/api/v1/properties/listings' },
      { method: 'POST', path: '/api/v1/shares/buy' },
      { method: 'GET', path: '/api/v1/yields/history' }
    ],
    dbTables: ['properties', 'shares', 'investors', 'rental_distributions'],
    initialPrompt: 'Build a fractional real estate investing app with 3D floorplan photos, rental yield projections, monthly rent dividend ledger, and legal ownership documents.',
    tags: ['Real Estate', 'Fractional', 'Rental Yield', 'Dividends'],
    stats: { users: '21.5k', rating: '4.86', compileSpeed: '1.3s' },
    overview: 'Crowdfunded commercial and residential real estate investment portal with automated rental distribution calculations and cap-rate metrics.'
  },

  // --- 3. HEALTH, FITNESS & WELLNESS (6 Templates) ---
  {
    id: 'fitness_pro',
    slug: 'pulsefit',
    name: 'PulseFit Pro Workout Tracker',
    tagline: 'HIIT Routines, Bodybuilding Sets, Calorie Ledger & Timer Engine',
    category: 'Health & Fitness',
    icon: '⚡',
    badge: 'Fitness',
    accentColor: '#2563EB',
    screens: ['Daily Routine Dashboard', 'Exercise Exercise Guide', 'Active HIIT Interval Timer', 'Calorie & Macro Ledger', 'Progress Analytics', 'Personal Bests'],
    endpoints: [
      { method: 'GET', path: '/api/v1/workouts/routines' },
      { method: 'POST', path: '/api/v1/workouts/log' },
      { method: 'GET', path: '/api/v1/user/stats' },
      { method: 'PUT', path: '/api/v1/user/goals' }
    ],
    dbTables: ['workouts', 'exercises', 'routine_logs', 'user_metrics'],
    initialPrompt: 'Develop a modern gym and bodybuilding workout app with rep counters, active rest timer countdown, calorie expenditure calculator, and SQLite workout logs.',
    tags: ['Fitness', 'Workout Timer', 'Rep Counter', 'Gym'],
    stats: { users: '42.1k', rating: '4.88', compileSpeed: '1.1s' },
    overview: 'High-intensity athletic conditioning engine with audio-cued rest intervals, RPE set tracking, and 1-rep-max estimation formulas.'
  },
  {
    id: 'macro_diet',
    slug: 'nutrilens',
    name: 'NutriLens AI Macro & Calorie',
    tagline: 'Barcode Food Scanner, Protein Tracking & Metabolic Calculator',
    category: 'Health & Fitness',
    icon: '🥗',
    badge: 'Nutrition',
    accentColor: '#16A34A',
    screens: ['Daily Macro Ring', 'Barcode Camera Scanner', 'Meal Logger', 'Water Intake Meter', 'Micronutrient Breakdown'],
    endpoints: [
      { method: 'GET', path: '/api/v1/nutrition/today' },
      { method: 'POST', path: '/api/v1/food/log-item' },
      { method: 'GET', path: '/api/v1/food/barcode/:code' }
    ],
    dbTables: ['food_items', 'meal_logs', 'macro_goals', 'water_logs'],
    initialPrompt: 'Create a clean calorie and macro counter app with animated protein/carb/fat circular progress rings, quick-add meal presets, and daily water hydration gauge.',
    tags: ['Macros', 'Calories', 'Nutrition', 'Hydration'],
    stats: { users: '53.6k', rating: '4.92', compileSpeed: '1.2s' },
    overview: 'Nutritional science tracking tool with dynamic caloric expenditure calculations based on TDEE, macronutrient balance rings, and micro-nutrient meters.'
  },
  {
    id: 'yoga_mind',
    slug: 'zenbreath',
    name: 'ZenBreath Yoga & Mindfulness',
    tagline: 'Guided Asana Flows, Pranayama Audio & Soundscapes',
    category: 'Health & Fitness',
    icon: '🧘',
    badge: 'Wellness',
    accentColor: '#8B5CF6',
    screens: ['Mindful Daily Flow', 'Asana Pose Library', 'Pranayama Breathing Pacer', 'Sleep Soundscapes', 'Meditation Journal'],
    endpoints: [
      { method: 'GET', path: '/api/v1/yoga/classes' },
      { method: 'GET', path: '/api/v1/audio/soundscapes' },
      { method: 'POST', path: '/api/v1/journal/entry' }
    ],
    dbTables: ['classes', 'poses', 'sessions', 'reflections'],
    initialPrompt: 'Build a calming yoga and meditation app with expanding breathing visualizer circle, ambient rain/ocean audio mixer, and illustrated pose posture guides.',
    tags: ['Yoga', 'Meditation', 'Breathing Pacer', 'Soundscapes'],
    stats: { users: '31.4k', rating: '4.94', compileSpeed: '1.0s' },
    overview: 'Holistic wellness and meditation sanctuary featuring rhythm-expanding breathwork rings, pose alignment cards, and offline white noise mixers.'
  },
  {
    id: 'running_gps',
    slug: 'stridex',
    name: 'StrideX GPS Running & Cadence',
    tagline: 'Split Times, Elevation Profiles, Heart Rate Zones & Shoe Mileage',
    category: 'Health & Fitness',
    icon: '🏃',
    badge: 'Athletics',
    accentColor: '#F97316',
    screens: ['Live Run HUD', 'GPS Route Map', 'Kilometer Split Table', 'Shoe Wear Meter', 'Weekly Mileage Goal'],
    endpoints: [
      { method: 'GET', path: '/api/v1/runs/history' },
      { method: 'POST', path: '/api/v1/runs/save' },
      { method: 'GET', path: '/api/v1/gear/shoes' }
    ],
    dbTables: ['runs', 'gps_points', 'shoes', 'running_goals'],
    initialPrompt: 'Design a marathon runner GPS companion app with real-time pace/cadence display, kilometer split time breakdown, and running shoe wear degradation tracker.',
    tags: ['Running', 'GPS Splits', 'Cadence', 'Marathon'],
    stats: { users: '38.0k', rating: '4.89', compileSpeed: '1.3s' },
    overview: 'Precision endurance running application with real-time min/km pace monitoring, elevation climb charts, and gear longevity mileage counters.'
  },
  {
    id: 'sleep_circadian',
    slug: 'somnaclock',
    name: 'SomnaClock Circadian Sleep',
    tagline: 'Optimal Bedtime Calculator, Smart Alarm & Sleep Debt Tracker',
    category: 'Health & Fitness',
    icon: '🌙',
    badge: 'Sleep',
    accentColor: '#6366F1',
    screens: ['Circadian Sleep Window', '90-min Cycle Calculator', 'Smart Gentle Alarm', 'Sleep Debt Ledger', 'Wind-Down Checklist'],
    endpoints: [
      { method: 'GET', path: '/api/v1/sleep/metrics' },
      { method: 'POST', path: '/api/v1/sleep/log-night' },
      { method: 'GET', path: '/api/v1/alarms/active' }
    ],
    dbTables: ['sleep_records', 'alarms', 'habits', 'circadian_profiles'],
    initialPrompt: 'Create a science-based sleep app that calculates 90-minute REM cycles for non-groggy morning wakeups, tracks cumulative sleep debt, and provides sunset wind-down reminders.',
    tags: ['Sleep Cycles', 'Circadian', 'Smart Alarm', 'REM'],
    stats: { users: '27.9k', rating: '4.87', compileSpeed: '1.1s' },
    overview: 'Chronobiology-backed sleep optimization platform that computes ideal bedtimes using natural 90-minute REM intervals and circadian phase delays.'
  },
  {
    id: 'pill_reminder',
    slug: 'medialert',
    name: 'MediAlert Pill & Water Tracker',
    tagline: 'Medication Schedules, Refill Reminders & Family Caregiver Sync',
    category: 'Health & Fitness',
    icon: '💊',
    badge: 'Healthcare',
    accentColor: '#0EA5E9',
    screens: ['Today Schedule Pillbox', 'Medication Detail & Dosage', 'Prescription Refill Alert', 'Side Effects Log', 'Doctor Contact Card'],
    endpoints: [
      { method: 'GET', path: '/api/v1/meds/schedule' },
      { method: 'POST', path: '/api/v1/meds/mark-taken' },
      { method: 'POST', path: '/api/v1/prescriptions/refill' }
    ],
    dbTables: ['medications', 'doses', 'logs', 'prescriptions'],
    initialPrompt: 'Develop a medication reminder app with visual pill shape/color identifier, missed dose alerts, pharmacy prescription refill countdown, and caregiver notification.',
    tags: ['Medication', 'Pillbox', 'Refill', 'Caregiver'],
    stats: { users: '23.1k', rating: '4.93', compileSpeed: '1.0s' },
    overview: 'Clinical adherence medication manager featuring visual pill shapes, dosage interval alerts, and automatic pharmacy refill triggers.'
  },

  // --- 4. E-COMMERCE & RETAIL (6 Templates) ---
  {
    id: 'luxury_sneakers',
    slug: 'kicksdrop',
    name: 'KicksDrop Sneaker Releases',
    tagline: 'Limited Drops, Verified Authenticity & Bidding Marketplace',
    category: 'E-Commerce',
    icon: '👟',
    badge: 'Streetwear',
    accentColor: '#EF4444',
    screens: ['Drop Calendar', 'Sneaker Detail & 360 View', 'Size Bid & Ask Matrix', 'Legit Check Certificate', 'Instant Checkout', 'Order History'],
    endpoints: [
      { method: 'GET', path: '/api/v1/sneakers/drops' },
      { method: 'GET', path: '/api/v1/sneakers/:id/pricing' },
      { method: 'POST', path: '/api/v1/bids/place' },
      { method: 'POST', path: '/api/v1/orders/buy-now' }
    ],
    dbTables: ['sneakers', 'drops', 'bids', 'orders', 'certificates'],
    initialPrompt: 'Create a high-end streetwear and sneaker marketplace app with upcoming drop countdown timers, StockX-style size bidding matrix, and verified authenticity badges.',
    tags: ['Sneakers', 'Streetwear', 'Drop Timer', 'Bidding'],
    stats: { users: '61.2k', rating: '4.91', compileSpeed: '1.3s' },
    overview: 'Streetwear release radar featuring live drop timers, market bid/ask spreads, and cryptographic authenticity certificate verification.'
  },
  {
    id: 'vintage_thrift',
    slug: 'rethread',
    name: 'ReThread Vintage & Resale',
    tagline: 'Curated 90s Jackets, Rare Denim & Peer-to-Peer Wardrobe Shop',
    category: 'E-Commerce',
    icon: '🧥',
    badge: 'Vintage',
    accentColor: '#D97706',
    screens: ['Curated Feed', 'Garment Measurements Guide', 'Make an Offer Chat', 'Seller Closet', 'Eco Impact Receipt'],
    endpoints: [
      { method: 'GET', path: '/api/v1/closet/items' },
      { method: 'POST', path: '/api/v1/offers/send' },
      { method: 'POST', path: '/api/v1/closet/list-item' }
    ],
    dbTables: ['vintage_items', 'sellers', 'offers', 'orders'],
    initialPrompt: 'Build a vintage clothing resale app with exact chest/length measurement overlays, in-app buyer negotiation offer counter, and circular fashion water saved counter.',
    tags: ['Vintage', 'Thrift', 'Resale', 'Offers'],
    stats: { users: '35.4k', rating: '4.86', compileSpeed: '1.2s' },
    overview: 'Circular fashion marketplace with detailed garment measurement diagrams, counter-offer price bargaining, and environmental water conservation metrics.'
  },
  {
    id: 'artisan_jewelry',
    slug: 'auralux',
    name: 'AuraLux Handcrafted Gems',
    tagline: 'Custom Gold Bands, Ethically Sourced Diamonds & Ring Sizer',
    category: 'E-Commerce',
    icon: '💍',
    badge: 'Luxury',
    accentColor: '#F59E0B',
    screens: ['Jewelry Collection', 'Interactive Ring Sizer', 'Custom Engraving Preview', 'Ethical Provenance', 'Velvet Gift Wrap Checkout'],
    endpoints: [
      { method: 'GET', path: '/api/v1/jewelry/catalog' },
      { method: 'POST', path: '/api/v1/custom/engraving' },
      { method: 'POST', path: '/api/v1/orders/gift' }
    ],
    dbTables: ['jewelry', 'materials', 'engravings', 'orders'],
    initialPrompt: 'Design a bespoke fine jewelry boutique app with on-screen finger ring size calibrator, custom cursive text engraving live preview, and gift wrapping options.',
    tags: ['Jewelry', 'Ring Sizer', 'Engraving', 'Luxury'],
    stats: { users: '21.0k', rating: '4.93', compileSpeed: '1.1s' },
    overview: 'High-jewelry atelier storefront featuring on-screen diameter ring sizing tools, custom laser engraving font renderers, and ethical gemstone origin records.'
  },
  {
    id: 'electronics_store',
    slug: 'techvault',
    name: 'TechVault Audio & Gear',
    tagline: 'Noise-Cancelling Cans, Mechanical Keyboards & Spec Comparison',
    category: 'E-Commerce',
    icon: '🎧',
    badge: 'Hardware',
    accentColor: '#4F46E5',
    screens: ['Hardware Catalog', 'Side-by-Side Spec Compare', 'Sound Signature Equalizer', 'Stock Notification', 'Express Checkout'],
    endpoints: [
      { method: 'GET', path: '/api/v1/hardware/products' },
      { method: 'GET', path: '/api/v1/hardware/compare' },
      { method: 'POST', path: '/api/v1/notify/restock' }
    ],
    dbTables: ['products', 'specs', 'reviews', 'inventory'],
    initialPrompt: 'Develop a modern tech hardware store app with side-by-side spec comparison table, audio frequency response charts, and back-in-stock SMS alerts.',
    tags: ['Electronics', 'Spec Compare', 'Hardware', 'Audio'],
    stats: { users: '47.3k', rating: '4.89', compileSpeed: '1.3s' },
    overview: 'Consumer electronics catalog with side-by-side technical specification diffing, frequency response curve visualizations, and real-time inventory counters.'
  },
  {
    id: 'beauty_skincare',
    slug: 'glowlab',
    name: 'GlowLab Clean Skincare',
    tagline: 'Ingredient Safety Checker, Skin Routine Builder & Serum Quiz',
    category: 'E-Commerce',
    icon: '✨',
    badge: 'Beauty',
    accentColor: '#EC4899',
    screens: ['Skincare Routine Builder', 'Ingredient Scanner', 'Skin Type Diagnostic Quiz', 'Product Detail', 'Refill Subscription'],
    endpoints: [
      { method: 'GET', path: '/api/v1/skincare/routine' },
      { method: 'POST', path: '/api/v1/quiz/diagnose' },
      { method: 'GET', path: '/api/v1/ingredients/safety' }
    ],
    dbTables: ['products', 'ingredients', 'routines', 'quiz_results'],
    initialPrompt: 'Create a clean cosmetics and skincare app with AM/PM routine order steps (Cleanse, Tone, Serum, Moisturize), ingredient toxicity checker, and auto-ship discounts.',
    tags: ['Skincare', 'Beauty', 'Routine Builder', 'Ingredients'],
    stats: { users: '39.8k', rating: '4.94', compileSpeed: '1.2s' },
    overview: 'Dermatological beauty commerce app with personalized morning/evening layering order guides and toxic ingredient safety rating badges.'
  },
  {
    id: 'plant_nursery',
    slug: 'foliageco',
    name: 'FoliageCo Houseplants & Pots',
    tagline: 'Pet-Friendly Monsteras, Terracotta Pots & Plant Care Guides',
    category: 'E-Commerce',
    icon: '🪴',
    badge: 'Botanical',
    accentColor: '#059669',
    screens: ['Plant Shop', 'Light Meter Guide', 'Pot & Soil Pairing', 'Watering Schedule Alert', 'Plant Hospital Diagnostic'],
    endpoints: [
      { method: 'GET', path: '/api/v1/plants/shop' },
      { method: 'GET', path: '/api/v1/plants/care-guide/:id' },
      { method: 'POST', path: '/api/v1/orders/plant-checkout' }
    ],
    dbTables: ['plants', 'care_schedules', 'pots', 'orders'],
    initialPrompt: 'Build a houseplant shop app with light requirements filter (Low light, Direct sun), pet-safe toxicity badges, ceramic pot color matcher, and weekly watering schedule sync.',
    tags: ['Plants', 'Botanical', 'Care Guides', 'Pet-Safe'],
    stats: { users: '28.3k', rating: '4.90', compileSpeed: '1.1s' },
    overview: 'Botanical nursery ordering tool pairing plant species with matching terracotta pots, pet toxicity warnings, and ambient sunlight requirement filters.'
  },

  // --- 5. MUSIC, AUDIO & STREAMING (5 Templates) ---
  {
    id: 'music_stream',
    slug: 'studiopulse',
    name: 'StudioPulse Spatial Music',
    tagline: 'Spatial Audio Playback, Waveform Visualizer & Dynamic Playlists',
    category: 'Music & Audio',
    icon: '🎵',
    badge: 'Audio',
    accentColor: '#C026D3',
    screens: ['Now Playing Player', 'Waveform Visualizer', 'Discover Radar', 'Custom Playlist Creator', 'Artist Profile', 'Offline Library'],
    endpoints: [
      { method: 'GET', path: '/api/v1/audio/tracks' },
      { method: 'GET', path: '/api/v1/audio/playlists' },
      { method: 'POST', path: '/api/v1/audio/like' },
      { method: 'GET', path: '/api/v1/audio/stream/:id' }
    ],
    dbTables: ['tracks', 'artists', 'playlists', 'playback_history'],
    initialPrompt: 'Build an ultra-sleek spatial audio streaming application with interactive scrubbing scrubber, live equalizer bars, curated artist playlists, and Express audio backend.',
    tags: ['Music', 'Spatial Audio', 'Waveform', 'Streaming'],
    stats: { users: '53.1k', rating: '4.91', compileSpeed: '1.3s' },
    overview: 'Audiophile music streaming player supporting lossless FLAC playback, dynamic visualizer waveforms, and synchronized lyrics scrolling.'
  },
  {
    id: 'podcast_network',
    slug: 'voicecast',
    name: 'VoiceCast Indie Podcasts',
    tagline: 'Chapter Markers, 1.5x Speed Control & Audio Transcript Search',
    category: 'Music & Audio',
    icon: '🎙️',
    badge: 'Podcasts',
    accentColor: '#9333EA',
    screens: ['Episode Feed', 'Episode Player with Chapters', 'Live Transcript Search', 'Download Queue', 'Creator Subscription'],
    endpoints: [
      { method: 'GET', path: '/api/v1/podcasts/episodes' },
      { method: 'GET', path: '/api/v1/transcripts/:episodeId' },
      { method: 'POST', path: '/api/v1/downloads/add' }
    ],
    dbTables: ['podcasts', 'episodes', 'chapters', 'subscriptions'],
    initialPrompt: 'Create a podcast player app with clickable chapter timestamps, speech-to-text transcript keyword search, variable playback speed (0.8x to 2.5x), and trim silence toggle.',
    tags: ['Podcasts', 'Transcripts', 'Speed Control', 'Audio'],
    stats: { users: '33.5k', rating: '4.88', compileSpeed: '1.2s' },
    overview: 'Spoken-word podcast player with clickable timestamp chapter markers, real-time transcript searching, and silence-skipping DSP algorithms.'
  },
  {
    id: 'lofi_radio',
    slug: 'chillwaves',
    name: 'ChillWaves Lo-Fi Study Station',
    tagline: '24/7 Lo-Fi Beats, Rain & Cafe Ambience Mixer & Pomodoro Timer',
    category: 'Music & Audio',
    icon: '📻',
    badge: 'Focus',
    accentColor: '#6366F1',
    screens: ['Live Stream Dial', 'Atmosphere Sound Mixer', 'Integrated Pomodoro Clock', 'Favorites Collection', 'Wallpaper Customizer'],
    endpoints: [
      { method: 'GET', path: '/api/v1/lofi/stations' },
      { method: 'GET', path: '/api/v1/ambient/layers' },
      { method: 'POST', path: '/api/v1/favorites/track' }
    ],
    dbTables: ['stations', 'ambient_sounds', 'pomodoro_sessions'],
    initialPrompt: 'Develop a lo-fi study radio app with ambient background sliders (Heavy Rain, Fireplace, Tokyo Cafe), built-in 25/5 min Pomodoro timer, and animated anime GIF backgrounds.',
    tags: ['Lo-Fi', 'Pomodoro', 'Ambience', 'Focus'],
    stats: { users: '44.8k', rating: '4.95', compileSpeed: '1.1s' },
    overview: 'Productivity sound machine combining 24/7 lo-fi hip-hop radio with multi-channel environmental audio layering and focus timers.'
  },
  {
    id: 'beat_maker',
    slug: 'groovepad',
    name: 'GroovePad 16-Step Drum Machine',
    tagline: '808 Bass, Synth Arpeggios, Sample Slicer & WAV Export',
    category: 'Music & Audio',
    icon: '🎛️',
    badge: 'Music Production',
    accentColor: '#EC4899',
    screens: ['16-Pad Drum Grid', 'Step Sequencer Timeline', 'Synth Soundbank', 'FX Reverb & Delay', 'Project Exporter'],
    endpoints: [
      { method: 'GET', path: '/api/v1/samples/packs' },
      { method: 'POST', path: '/api/v1/beats/save' },
      { method: 'POST', path: '/api/v1/audio/export-wav' }
    ],
    dbTables: ['sound_kits', 'patterns', 'user_beats'],
    initialPrompt: 'Design a mobile beatmaker app with 16 responsive velocity tap pads, 120-140 BPM tempo tap, 4-track sequencer grid, and instant audio loop WAV exporter.',
    tags: ['Beatmaker', 'Drum Machine', 'Sequencer', 'Audio FX'],
    stats: { users: '29.2k', rating: '4.86', compileSpeed: '1.4s' },
    overview: 'Interactive rhythm workstation featuring low-latency velocity-sensitive drum pads, step sequencers, and digital delay effect buses.'
  },
  {
    id: 'audiobook_library',
    slug: 'audionarrator',
    name: 'AudioNarrator Voice Book Club',
    tagline: 'Narrated Best-Sellers, Sleep Timer & Bookmark Annotations',
    category: 'Music & Audio',
    icon: '📚',
    badge: 'Books',
    accentColor: '#0EA5E9',
    screens: ['Audiobook Catalog', 'Player with Sleep Timer', 'Chapter Index', 'Personal Voice Notes', 'Listening Milestones'],
    endpoints: [
      { method: 'GET', path: '/api/v1/audiobooks/list' },
      { method: 'POST', path: '/api/v1/progress/sync' },
      { method: 'POST', path: '/api/v1/bookmarks/create' }
    ],
    dbTables: ['audiobooks', 'chapters', 'bookmarks', 'listening_stats'],
    initialPrompt: 'Build an audiobook reading application with fade-out bedtime sleep timer (15, 30, 45 mins), highlighted voice bookmarks, and cross-device listening progress sync.',
    tags: ['Audiobooks', 'Sleep Timer', 'Bookmarks', 'Listening'],
    stats: { users: '37.1k', rating: '4.90', compileSpeed: '1.2s' },
    overview: 'Long-form literary audiobook player with progressive resume points, sleep fade timers, and synchronized chapter transcripts.'
  },

  // --- 6. TRAVEL, HOSPITALITY & BOOKING (5 Templates) ---
  {
    id: 'travel_luxury',
    slug: 'nomadlux',
    name: 'NomadLux Luxury Retreats',
    tagline: 'Private Villas, Alpine Chalets, Flight Concierge & Itineraries',
    category: 'Travel & Booking',
    icon: '✈️',
    badge: 'Travel',
    accentColor: '#4F46E5',
    screens: ['Featured Destinations', 'Villa Gallery & 3D Tour', 'Calendar Date Booking', 'Trip Itinerary Planner', 'Concierge Chat', 'Booking Confirmation'],
    endpoints: [
      { method: 'GET', path: '/api/v1/destinations/list' },
      { method: 'GET', path: '/api/v1/villas/:id' },
      { method: 'POST', path: '/api/v1/bookings/reserve' },
      { method: 'GET', path: '/api/v1/itineraries/:id' }
    ],
    dbTables: ['destinations', 'villas', 'amenities', 'bookings', 'itinerary_days'],
    initialPrompt: 'Create a five-star luxury travel and villa booking mobile app with multi-night price calculation, interactive amenity checkmarks, flight concierge, and SQLite booking records.',
    tags: ['Travel', 'Luxury Villas', 'Itinerary', 'Concierge'],
    stats: { users: '33.9k', rating: '4.89', compileSpeed: '1.2s' },
    overview: 'High-end hospitality booking engine featuring multi-day itinerary timelines, private villa virtual tours, and in-app concierge messaging.'
  },
  {
    id: 'hotel_boutique',
    slug: 'havenhotels',
    name: 'Haven Boutique Hotels',
    tagline: 'Keyless Mobile Door Unlock, Room Service & Spa Booking',
    category: 'Travel & Booking',
    icon: '🏨',
    badge: 'Hospitality',
    accentColor: '#B45309',
    screens: ['Hotel Rooms', 'NFC Digital Key', 'In-Room Dining Menu', 'Spa Appointment Booking', 'Bill Folio & Express Checkout'],
    endpoints: [
      { method: 'GET', path: '/api/v1/hotel/rooms' },
      { method: 'POST', path: '/api/v1/key/generate' },
      { method: 'POST', path: '/api/v1/dining/order' }
    ],
    dbTables: ['rooms', 'keys', 'spa_bookings', 'room_orders'],
    initialPrompt: 'Design a boutique hotel companion app with simulated NFC digital room key unlock, 24/7 room service ordering tray, and scheduled spa treatment booking.',
    tags: ['Hotels', 'Digital Key', 'Room Service', 'Spa'],
    stats: { users: '24.8k', rating: '4.91', compileSpeed: '1.1s' },
    overview: 'In-stay guest experience platform supporting digital NFC door access, room dining requests, and real-time room bill checking.'
  },
  {
    id: 'flight_tracker',
    slug: 'aeroradar',
    name: 'AeroRadar Live Flight Tracker',
    tagline: 'Real-time Flight Status, Gate Changes & Terminal Gate Maps',
    category: 'Travel & Booking',
    icon: '🛫',
    badge: 'Aviation',
    accentColor: '#0284C7',
    screens: ['Flight Search', 'Live Radar Route Map', 'Baggage Carousel Alert', 'Terminal Gate Wayfinding', 'Flight Delay Statistics'],
    endpoints: [
      { method: 'GET', path: '/api/v1/flights/status/:code' },
      { method: 'GET', path: '/api/v1/airports/gates' },
      { method: 'POST', path: '/api/v1/alerts/track-flight' }
    ],
    dbTables: ['flights', 'airports', 'user_tracked_flights'],
    initialPrompt: 'Develop a flight tracker app with tail-number flight route live tracking, push alert simulation for gate changes and boarding calls, and baggage carousel number lookup.',
    tags: ['Aviation', 'Flights', 'Live Radar', 'Terminal Gates'],
    stats: { users: '51.7k', rating: '4.93', compileSpeed: '1.3s' },
    overview: 'Real-time flight status and aviation tracking tool with interactive airport terminal maps and baggage claim carousel notifications.'
  },
  {
    id: 'hiking_trails',
    slug: 'summitpath',
    name: 'SummitPath Offline Trail Guide',
    tagline: 'Topo Maps, Elevation Gain, Trailhead GPS & Offline GPX',
    category: 'Travel & Booking',
    icon: '🏔️',
    badge: 'Outdoors',
    accentColor: '#15803D',
    screens: ['Trail Explorer', 'Topographic Offline Map', 'Elevation Profile Graph', 'Emergency SOS Compass', 'Trail Review & Photo Feed'],
    endpoints: [
      { method: 'GET', path: '/api/v1/trails/nearby' },
      { method: 'GET', path: '/api/v1/trails/:id/gpx' },
      { method: 'POST', path: '/api/v1/trails/review' }
    ],
    dbTables: ['trails', 'waypoints', 'gpx_routes', 'reviews'],
    initialPrompt: 'Create an outdoor hiking trails app with offline topographic contours, elevation gain/loss charts, trailhead parking coordinates, and offline compass waypoint indicator.',
    tags: ['Hiking', 'Outdoors', 'Topo Maps', 'Offline GPX'],
    stats: { users: '36.4k', rating: '4.92', compileSpeed: '1.2s' },
    overview: 'Wilderness navigation guide featuring offline contour topo maps, difficulty ratings, and summit elevation gain graphs.'
  },
  {
    id: 'city_scooter',
    slug: 'voltscoot',
    name: 'VoltScoot Urban Micro-Mobility',
    tagline: '1-Tap QR Unlock, Battery Range Map & Geofenced Parking Zones',
    category: 'Travel & Booking',
    icon: '🛴',
    badge: 'Mobility',
    accentColor: '#E11D48',
    screens: ['Live Fleet Map', 'QR Scanner Unlock', 'Active Ride Speedometer', 'Geofence Parking Verification', 'Ride Receipt & CO2 Saved'],
    endpoints: [
      { method: 'GET', path: '/api/v1/scooters/nearby' },
      { method: 'POST', path: '/api/v1/ride/start' },
      { method: 'POST', path: '/api/v1/ride/end' }
    ],
    dbTables: ['scooters', 'rides', 'parking_zones', 'users'],
    initialPrompt: 'Build an electric scooter sharing app with map fleet view, camera QR code unlock, live ride speedometer and battery percentage, and designated parking photo check.',
    tags: ['Micro-Mobility', 'Scooters', 'Fleet Map', 'QR Unlock'],
    stats: { users: '42.9k', rating: '4.87', compileSpeed: '1.3s' },
    overview: 'Urban electric vehicle sharing system with fleet GPS geolocation, battery range estimations, and mandatory designated parking photo verifications.'
  },

  // --- 7. PRODUCTIVITY, SAAS & DEV TOOLS (6 Templates) ---
  {
    id: 'kanban_board',
    slug: 'agileflow',
    name: 'AgileFlow Kanban & Sprint',
    tagline: 'Drag-and-Drop Task Cards, WIP Limits, Burndown & Sprints',
    category: 'Productivity',
    icon: '📋',
    badge: 'Project Mgmt',
    accentColor: '#6366F1',
    screens: ['Kanban Board Columns', 'Card Detail & Checklist', 'Sprint Burndown Chart', 'Team Assignees', 'Activity Log'],
    endpoints: [
      { method: 'GET', path: '/api/v1/boards/current' },
      { method: 'POST', path: '/api/v1/tasks/move' },
      { method: 'POST', path: '/api/v1/tasks/create' }
    ],
    dbTables: ['boards', 'columns', 'cards', 'members'],
    initialPrompt: 'Develop an agile Kanban project management app with columns (Backlog, In Progress, Review, Done), drag card simulation, task checklists, and sprint progress gauge.',
    tags: ['Kanban', 'Agile', 'Sprint', 'Task Board'],
    stats: { users: '58.2k', rating: '4.91', compileSpeed: '1.2s' },
    overview: 'Software engineering task orchestrator featuring multi-column workflow stages, assignment avatars, and velocity burndown charts.'
  },
  {
    id: 'markdown_notes',
    slug: 'obsidianmind',
    name: 'ObsidianMind Knowledge Graph',
    tagline: 'Bidirectional [[Wiki]] Links, Markdown Math & Local Privacy',
    category: 'Productivity',
    icon: '🧠',
    badge: 'Notes & PKM',
    accentColor: '#8B5CF6',
    screens: ['Document Editor', 'Live Markdown Preview', 'Interactive Node Graph', 'Backlinks Drawer', 'Tag Explorer'],
    endpoints: [
      { method: 'GET', path: '/api/v1/notes/all' },
      { method: 'POST', path: '/api/v1/notes/save' },
      { method: 'GET', path: '/api/v1/graph/connections' }
    ],
    dbTables: ['notes', 'links', 'tags'],
    initialPrompt: 'Create a personal knowledge management app with Markdown editing, [[wiki-style]] internal linking, interactive 2D node connections graph, and offline SQLite storage.',
    tags: ['Markdown', 'Knowledge Graph', 'Wiki Links', 'PKM'],
    stats: { users: '49.1k', rating: '4.96', compileSpeed: '1.4s' },
    overview: 'Personal knowledge base engine with bi-directional wikilink parsing, interactive force-directed graph node previews, and local encryption.'
  },
  {
    id: 'habit_streaks',
    slug: 'atomicfocus',
    name: 'AtomicFocus Habit Streaks',
    tagline: 'Daily Habit Check-in, GitHub-Style Heatmap & Streak Shields',
    category: 'Productivity',
    icon: '🔥',
    badge: 'Habits',
    accentColor: '#F97316',
    screens: ['Today Routine Grid', 'Habit Progress Heatmap', 'Streak Shield Vault', 'Weekly Review Report', 'Habit Builder Wizard'],
    endpoints: [
      { method: 'GET', path: '/api/v1/habits/today' },
      { method: 'POST', path: '/api/v1/habits/:id/toggle' },
      { method: 'GET', path: '/api/v1/habits/heatmap' }
    ],
    dbTables: ['habits', 'completions', 'streaks', 'shields'],
    initialPrompt: 'Build an Atomic Habits companion app with daily checkmarks, 365-day green contribution heatmap grid, motivational streak counters, and emergency streak freeze shields.',
    tags: ['Habits', 'Streaks', 'Heatmap', 'Productivity'],
    stats: { users: '63.7k', rating: '4.94', compileSpeed: '1.1s' },
    overview: 'Behavioral habit tracker featuring GitHub-style annual consistency heatmaps, streak preservation tokens, and morning/evening cue routines.'
  },
  {
    id: 'server_monitor',
    slug: 'cloudpulse',
    name: 'CloudPulse DevOps Server Monitor',
    tagline: 'CPU/RAM Graphs, Docker Containers, SSH Terminal & Incident Alerts',
    category: 'Productivity',
    icon: '🖥️',
    badge: 'DevOps',
    accentColor: '#0EA5E9',
    screens: ['Cluster Health Overview', 'Server Detail & CPU Sparkline', 'Docker Container List', 'Simulated SSH Terminal', 'Alert Notification Feed'],
    endpoints: [
      { method: 'GET', path: '/api/v1/servers/metrics' },
      { method: 'POST', path: '/api/v1/containers/restart' },
      { method: 'GET', path: '/api/v1/incidents/active' }
    ],
    dbTables: ['servers', 'metrics', 'containers', 'incidents'],
    initialPrompt: 'Design a mobile DevOps server monitor app with real-time CPU/Memory gauge dials, Docker container restart buttons, active outage alerts, and mock terminal logs.',
    tags: ['DevOps', 'Server Monitor', 'Docker', 'Metrics'],
    stats: { users: '38.4k', rating: '4.90', compileSpeed: '1.3s' },
    overview: 'Infrastructure observability mobile tool with live CPU/RAM telemetry gauges, Docker container state controls, and incident trigger logs.'
  },
  {
    id: 'authenticator_2fa',
    slug: 'vaultauth',
    name: 'VaultAuth 2FA & TOTP Token',
    tagline: 'Time-Based 30s Passcodes, Encrypted Cloud Backup & FaceID Lock',
    category: 'Productivity',
    icon: '🔐',
    badge: 'Security',
    accentColor: '#10B981',
    screens: ['TOTP Passcode Grid', 'QR Account Scanner', 'Encrypted Backup Key', 'Security Audit Report', 'Biometric App Lock'],
    endpoints: [
      { method: 'GET', path: '/api/v1/auth/accounts' },
      { method: 'POST', path: '/api/v1/auth/add-totp' },
      { method: 'POST', path: '/api/v1/auth/verify-token' }
    ],
    dbTables: ['accounts', 'totp_keys', 'audit_logs'],
    initialPrompt: 'Create a two-factor authenticator app with rotating 30-second circular countdown timers, 1-tap copy 6-digit codes, service logos (GitHub, Google, AWS), and biometric lock.',
    tags: ['2FA', 'Security', 'TOTP', 'Authenticator'],
    stats: { users: '56.9k', rating: '4.97', compileSpeed: '1.0s' },
    overview: 'Cryptographic time-based one-time password (TOTP) authenticator with animated circular 30-second expiry sweeps and biometric access gating.'
  },
  {
    id: 'freelance_timer',
    slug: 'hourglasspro',
    name: 'Hourglass Client Time Tracker',
    tagline: 'Billable Stopwatch, Hourly Rate Calculations & Timesheet CSV',
    category: 'Productivity',
    icon: '⏱️',
    badge: 'Freelance',
    accentColor: '#EC4899',
    screens: ['Active Stopwatch HUD', 'Client & Project Selector', 'Weekly Timesheet Table', 'Invoice Hours Summary', 'Manual Time Entry'],
    endpoints: [
      { method: 'GET', path: '/api/v1/time/entries' },
      { method: 'POST', path: '/api/v1/time/start-timer' },
      { method: 'POST', path: '/api/v1/time/stop-timer' }
    ],
    dbTables: ['clients', 'projects', 'time_entries', 'rates'],
    initialPrompt: 'Develop a freelancer billable hours stopwatch app with client hourly rate multiplication, live ticking earnings display, and 1-click weekly timesheet CSV export.',
    tags: ['Time Tracking', 'Freelance', 'Billable Hours', 'Stopwatch'],
    stats: { users: '31.2k', rating: '4.88', compileSpeed: '1.1s' },
    overview: 'Consulting and agency time tracker displaying real-time billable currency accumulators, client project categorizations, and CSV timesheet exports.'
  },

  // --- 8. SOCIAL, DATING & COMMUNITY (5 Templates) ---
  {
    id: 'pet_community',
    slug: 'pawpals',
    name: 'PawPals Pet Social & Playdates',
    tagline: 'Dog Park Meetups, Pet Health Records & Lost Pet Alerts',
    category: 'Social',
    icon: '🐾',
    badge: 'Pets',
    accentColor: '#F59E0B',
    screens: ['Pet Social Feed', 'Playdate Map & Dog Parks', 'Pet Passport Profile', 'Lost Pet Alert Broadcast', 'Direct Messaging'],
    endpoints: [
      { method: 'GET', path: '/api/v1/pets/feed' },
      { method: 'POST', path: '/api/v1/playdates/create' },
      { method: 'POST', path: '/api/v1/alerts/lost-pet' }
    ],
    dbTables: ['pets', 'owners', 'posts', 'meetups', 'messages'],
    initialPrompt: 'Build a pet owner community social app with dog breed profiles, local park playdate RSVPs, photo feeds with likes, and emergency neighborhood lost-pet broadcasts.',
    tags: ['Pets', 'Community', 'Dog Park', 'Social'],
    stats: { users: '41.3k', rating: '4.91', compileSpeed: '1.2s' },
    overview: 'Pet care and owner social network offering dog park geolocation check-ins, medical passport logs, and neighborhood lost-pet beacons.'
  },
  {
    id: 'book_club',
    slug: 'inkandquill',
    name: 'Ink & Quill Literary Club',
    tagline: 'Monthly Book Reading Challenges, Spoilers Discussion & Quotes',
    category: 'Social',
    icon: '📖',
    badge: 'Books',
    accentColor: '#8B5CF6',
    screens: ['Monthly Pick Discussion', 'Chapter Reading Progress', 'Quotes Highlighter', 'Spoiler-Tagged Comments', 'Bookshelf Showcase'],
    endpoints: [
      { method: 'GET', path: '/api/v1/books/current-read' },
      { method: 'POST', path: '/api/v1/discussions/reply' },
      { method: 'POST', path: '/api/v1/shelf/add' }
    ],
    dbTables: ['books', 'discussions', 'comments', 'reading_progress'],
    initialPrompt: 'Create a book club reading app with spoiler-hidden discussion comments, annual reading challenge progress bar, and aesthetic book cover shelf display.',
    tags: ['Books', 'Reading Club', 'Discussion', 'Community'],
    stats: { users: '28.7k', rating: '4.93', compileSpeed: '1.1s' },
    overview: 'Literary discussion community with spoiler-blurred commentary, shared reading progress percentages, and digital bookshelf customization.'
  },
  {
    id: 'gamer_squad',
    slug: 'respawnlfg',
    name: 'Respawn LFG Gaming Squads',
    tagline: 'Find Teammates for Valorant, Apex & Warzone with Rank Match',
    category: 'Social',
    icon: '🎮',
    badge: 'Gaming',
    accentColor: '#10B981',
    screens: ['LFG Squad Finder', 'Player Stat Card & Rank', 'Voice Channel Lobby', 'Game Selector', 'Team Chat'],
    endpoints: [
      { method: 'GET', path: '/api/v1/lfg/lobbies' },
      { method: 'POST', path: '/api/v1/lobbies/join' },
      { method: 'GET', path: '/api/v1/player/stats/:handle' }
    ],
    dbTables: ['games', 'lobbies', 'players', 'rankings'],
    initialPrompt: 'Develop a gamer looking-for-group (LFG) app with competitive rank filtering, microphone required badges, Discord link integrations, and instant squad invites.',
    tags: ['Gaming', 'LFG', 'Squad Finder', 'Esports'],
    stats: { users: '62.4k', rating: '4.89', compileSpeed: '1.3s' },
    overview: 'Esports matchmaking portal grouping competitive players by competitive tier, communication preference, and active play schedules.'
  },
  {
    id: 'neighborhood_borrow',
    slug: 'sharehood',
    name: 'ShareHood Local Tool Borrowing',
    tagline: 'Borrow Ladders, Drills & Lawn Mowers from Trusted Neighbors',
    category: 'Social',
    icon: '🔨',
    badge: 'Neighborhood',
    accentColor: '#059669',
    screens: ['Neighborhood Item Feed', 'Item Request Form', 'Return Schedule Calendar', 'Neighbor Trust Rating', 'Borrow Chat'],
    endpoints: [
      { method: 'GET', path: '/api/v1/items/available' },
      { method: 'POST', path: '/api/v1/borrow/request' },
      { method: 'POST', path: '/api/v1/reviews/neighbor' }
    ],
    dbTables: ['items', 'users', 'borrow_requests', 'neighborhoods'],
    initialPrompt: 'Build a circular neighborhood sharing app where verified neighbors can lend lawnmowers, power tools, and camping gear with deposit escrows and review stars.',
    tags: ['Sharing', 'Neighborhood', 'Tool Lending', 'Eco'],
    stats: { users: '19.8k', rating: '4.86', compileSpeed: '1.2s' },
    overview: 'Hyperlocal community sharing economy tool allowing verified street neighbors to catalog, request, and safely return household equipment.'
  },
  {
    id: 'coffee_meetup',
    slug: 'connectcup',
    name: 'ConnectCup Professional Coffee',
    tagline: 'Casual 30-min Chats with Tech Founders, Designers & Engineers',
    category: 'Social',
    icon: '☕',
    badge: 'Networking',
    accentColor: '#0284C7',
    screens: ['Curated Coffee Matches', 'Mutual Interests Match', 'Cafe Meeting Spot Suggestion', 'Calendar Sync', 'Post-Chat Followup'],
    endpoints: [
      { method: 'GET', path: '/api/v1/matches/weekly' },
      { method: 'POST', path: '/api/v1/coffee/schedule' },
      { method: 'GET', path: '/api/v1/venues/quiet-cafes' }
    ],
    dbTables: ['profiles', 'matches', 'meetings', 'venues'],
    initialPrompt: 'Design a career networking app that pairs professionals for weekly 30-minute coffee chats based on mutual skills, recommending quiet nearby cafes.',
    tags: ['Networking', 'Coffee Chats', 'Career', 'Mentorship'],
    stats: { users: '32.1k', rating: '4.90', compileSpeed: '1.2s' },
    overview: 'Casual professional networking system curating weekly peer introductions and suggesting midpoint coffee shops with reliable Wi-Fi.'
  },

  // --- 9. EDUCATION & LEARNING (5 Templates) ---
  {
    id: 'language_flashcards',
    slug: 'polyglotleitner',
    name: 'Polyglot Leitner Flashcards',
    tagline: 'Spaced Repetition System (SRS) for Spanish, Japanese & German',
    category: 'Education',
    icon: '🧠',
    badge: 'Languages',
    accentColor: '#E11D48',
    screens: ['Daily Review Deck', 'SRS Flip Card with Audio', 'Retention Memory Curve', 'Vocabulary Builder', 'Grammar Rule Cards'],
    endpoints: [
      { method: 'GET', path: '/api/v1/srs/due-cards' },
      { method: 'POST', path: '/api/v1/srs/submit-review' },
      { method: 'GET', path: '/api/v1/decks/list' }
    ],
    dbTables: ['decks', 'cards', 'reviews', 'retention_stats'],
    initialPrompt: 'Create a language learning flashcard app using the SM-2 Spaced Repetition algorithm (Again, Hard, Good, Easy buttons), audio pronunciation playback, and streak stats.',
    tags: ['Languages', 'Flashcards', 'SRS', 'Memory'],
    stats: { users: '52.9k', rating: '4.95', compileSpeed: '1.1s' },
    overview: 'Cognitive memory training flashcard system driven by the SM-2 spaced repetition algorithm with native audio pronunciation samples.'
  },
  {
    id: 'code_practice',
    slug: 'byteforge',
    name: 'ByteForge Mobile Code Challenges',
    tagline: 'Python & JavaScript Algorithm Drills with In-App Code Runner',
    category: 'Education',
    icon: '💻',
    badge: 'Coding',
    accentColor: '#4F46E5',
    screens: ['Problem Catalog (Easy/Med/Hard)', 'Mobile Code Editor', 'Test Case Runner & Console', 'Algorithm Complexity Hint', 'Leaderboard'],
    endpoints: [
      { method: 'GET', path: '/api/v1/problems/all' },
      { method: 'POST', path: '/api/v1/code/evaluate' },
      { method: 'GET', path: '/api/v1/leaderboard/top' }
    ],
    dbTables: ['problems', 'test_cases', 'submissions', 'user_rankings'],
    initialPrompt: 'Develop a mobile coding practice app with syntax-highlighted code editor, input/output test case validator, time complexity explanations, and daily programming challenges.',
    tags: ['Coding', 'Algorithms', 'Code Runner', 'Python'],
    stats: { users: '46.1k', rating: '4.92', compileSpeed: '1.4s' },
    overview: 'Mobile software engineering interview prep suite featuring sandboxed syntax code execution, sample test suites, and Big-O explanations.'
  },
  {
    id: 'math_quiz_kids',
    slug: 'mathtitan',
    name: 'MathTitan Gamified Arithmetic',
    tagline: 'Speed Multiplication, Mental Fractions & Avatar Level-Ups',
    category: 'Education',
    icon: '🔢',
    badge: 'Kids Math',
    accentColor: '#10B981',
    screens: ['Arithmetic Challenge Arena', 'Timed Flash Questions', 'Avatar Armor Shop', 'Parent Report Card', 'Math Boss Battles'],
    endpoints: [
      { method: 'GET', path: '/api/v1/math/questions' },
      { method: 'POST', path: '/api/v1/math/submit-score' },
      { method: 'GET', path: '/api/v1/rewards/shop' }
    ],
    dbTables: ['questions', 'scores', 'rewards', 'avatars'],
    initialPrompt: 'Build an educational arithmetic game app for kids with rapid-fire addition/multiplication questions, earnable gold coins to customize an avatar hero, and progress reports.',
    tags: ['Math', 'Kids', 'Gamified', 'Arithmetic'],
    stats: { users: '34.7k', rating: '4.91', compileSpeed: '1.0s' },
    overview: 'Gamified elementary mathematics training portal with speed round challenges, coin reward unlockables, and diagnostic parent progress charts.'
  },
  {
    id: 'guitar_tabs',
    slug: 'fretboardpro',
    name: 'FretboardPro Guitar Tabs & Chords',
    tagline: 'Auto-Scrolling Tabs, Chromatic Tuner & Transpose Engine',
    category: 'Education',
    icon: '🎸',
    badge: 'Music Theory',
    accentColor: '#D97706',
    screens: ['Song Tab Sheet with Auto-Scroll', 'Guitar Chord Fingerings', 'Microphone Pitch Tuner', 'Metronome BPM Beat', 'Saved Songbook'],
    endpoints: [
      { method: 'GET', path: '/api/v1/tabs/search' },
      { method: 'GET', path: '/api/v1/chords/diagram/:name' },
      { method: 'POST', path: '/api/v1/songbook/add' }
    ],
    dbTables: ['songs', 'tabs', 'chords', 'songbooks'],
    initialPrompt: 'Create a guitar player companion app with hands-free auto-scrolling tab reader, key transpose selector (+1/-1 semitones), and illustrated chord fret diagram fingerings.',
    tags: ['Guitar', 'Chords', 'Tabs', 'Tuner'],
    stats: { users: '43.2k', rating: '4.90', compileSpeed: '1.2s' },
    overview: 'Musician reference workstation with hands-free variable-speed auto-scrolling tablature, interactive chord fingering charts, and key transpositions.'
  },
  {
    id: 'astronomy_guide',
    slug: 'stargazerap',
    name: 'StarGazer AR Constellation Map',
    tagline: 'Point Phone at Night Sky, ISS Passes & Meteor Shower Alerts',
    category: 'Education',
    icon: '🔭',
    badge: 'Astronomy',
    accentColor: '#6366F1',
    screens: ['Night Sky Compass', 'Planet & Star Detail', 'ISS Flyover Countdown', 'Tonight Visibility Forecast', 'Deep Space Gallery'],
    endpoints: [
      { method: 'GET', path: '/api/v1/sky/visible-planets' },
      { method: 'GET', path: '/api/v1/iss/next-pass' },
      { method: 'GET', path: '/api/v1/weather/stargazing' }
    ],
    dbTables: ['celestial_bodies', 'events', 'satellites', 'observations'],
    initialPrompt: 'Develop a night sky observation guide app with compass-guided constellation coordinates, upcoming meteor shower calendars, and International Space Station flyover times.',
    tags: ['Astronomy', 'Stars', 'ISS', 'Space'],
    stats: { users: '38.6k', rating: '4.94', compileSpeed: '1.3s' },
    overview: 'Amateur astronomy portal displaying real-time planetary positions, cloud cover visibility forecasts, and satellite pass notifications.'
  },

  // --- 10. SMART HOME & IOT (5 Templates) ---
  {
    id: 'smart_lighting',
    slug: 'lumierehome',
    name: 'Lumiere Smart Home & Lighting',
    tagline: 'RGB Color Wheel, Room Scene Automation & Power Consumption',
    category: 'Smart Home',
    icon: '💡',
    badge: 'IoT',
    accentColor: '#F59E0B',
    screens: ['Room Lighting Grid', '16-Million Color Wheel', 'Automated Sunset Routine', 'Energy Wattage Gauge', 'Device Pairing'],
    endpoints: [
      { method: 'GET', path: '/api/v1/iot/lights' },
      { method: 'PUT', path: '/api/v1/iot/light/:id/state' },
      { method: 'GET', path: '/api/v1/energy/usage' }
    ],
    dbTables: ['rooms', 'lights', 'scenes', 'energy_logs'],
    initialPrompt: 'Build an IoT smart lighting controller app with interactive hex color picker wheel, brightness slider, preset scenes (Movie Night, Read, Party), and room master power toggles.',
    tags: ['Smart Home', 'IoT', 'Lighting', 'Color Wheel'],
    stats: { users: '45.0k', rating: '4.89', compileSpeed: '1.2s' },
    overview: 'Smart bulb and ambient luminaire control app with interactive RGB spectrum selectors, room automation schedules, and kilowatt consumption gauges.'
  },
  {
    id: 'plant_sensor',
    slug: 'soilbot',
    name: 'SoilBot Smart Garden Sensors',
    tagline: 'Soil Moisture %, Ambient Lux Meter & Automated Drip Irrigation',
    category: 'Smart Home',
    icon: '🌱',
    badge: 'Garden IoT',
    accentColor: '#16A34A',
    screens: ['Plant Sensor Dashboard', 'Live Moisture % Graph', 'Manual Water Valve Trigger', 'Sunlight Exposure History', 'Low Water Alert'],
    endpoints: [
      { method: 'GET', path: '/api/v1/sensors/live' },
      { method: 'POST', path: '/api/v1/irrigation/pump-water' },
      { method: 'GET', path: '/api/v1/sensors/history' }
    ],
    dbTables: ['sensors', 'readings', 'valves', 'plant_profiles'],
    initialPrompt: 'Create a smart gardening sensor app showing live soil moisture percentages, battery levels of Bluetooth soil probes, and a 1-tap remote water pump trigger button.',
    tags: ['Smart Garden', 'Sensors', 'Moisture', 'Irrigation'],
    stats: { users: '21.4k', rating: '4.91', compileSpeed: '1.1s' },
    overview: 'Agricultural telemetry and micro-irrigation controller displaying capacitive soil moisture levels, battery health, and remote solenoid valve triggers.'
  },
  {
    id: 'ev_telematics',
    slug: 'voltcharge',
    name: 'VoltCharge EV Range & Climate',
    tagline: 'Battery State of Charge (SoC), Pre-Heat Cabin & Supercharger Map',
    category: 'Smart Home',
    icon: '⚡',
    badge: 'Automotive',
    accentColor: '#0EA5E9',
    screens: ['Vehicle Status (Range/Battery %)', 'Remote Climate Control (22°C)', 'Fast Charger Route Map', 'Charge Schedule & Cost', 'Lock/Honk Controls'],
    endpoints: [
      { method: 'GET', path: '/api/v1/vehicle/telematics' },
      { method: 'POST', path: '/api/v1/vehicle/climate' },
      { method: 'GET', path: '/api/v1/chargers/available' }
    ],
    dbTables: ['vehicles', 'charge_sessions', 'superchargers', 'commands'],
    initialPrompt: 'Design a modern electric vehicle telematics app with battery percentage ring, remote cabin AC temperature slider, charge port unlock button, and nearby fast chargers.',
    tags: ['EV', 'Automotive', 'Telematics', 'Superchargers'],
    stats: { users: '39.7k', rating: '4.93', compileSpeed: '1.4s' },
    overview: 'Connected electric vehicle dashboard featuring remote cabin HVAC pre-conditioning, charge port actuators, and route-planned charger stops.'
  },
  {
    id: 'home_security',
    slug: 'sentinelcam',
    name: 'SentinelCam Video Security',
    tagline: 'Live Doorbell Stream, Motion Detection Clips & 2-Way Intercom',
    category: 'Smart Home',
    icon: '📹',
    badge: 'Security',
    accentColor: '#DC2626',
    screens: ['Camera Multi-Grid', 'Live Doorbell Video Stream', 'Motion Event Timeline', 'Two-Way Audio Talk', 'Armed/Disarmed Modes'],
    endpoints: [
      { method: 'GET', path: '/api/v1/cams/streams' },
      { method: 'GET', path: '/api/v1/events/motion-clips' },
      { method: 'POST', path: '/api/v1/security/set-mode' }
    ],
    dbTables: ['cameras', 'events', 'modes', 'recordings'],
    initialPrompt: 'Develop a smart doorbell and security camera app with multi-camera grid preview, event recording timeline with package delivery alerts, and push-to-talk intercom button.',
    tags: ['Security', 'CCTV', 'Doorbell', 'Smart Home'],
    stats: { users: '51.2k', rating: '4.88', compileSpeed: '1.3s' },
    overview: 'Perimeter home surveillance suite with multi-feed live RTSP stream previews, package detection event timelines, and system arm/disarm modes.'
  },
  {
    id: 'thermostat_climate',
    slug: 'aetherstat',
    name: 'AetherStat Smart Climate',
    tagline: 'Dual-Zone HVAC Control, Humidity Sensors & Eco Savings Leaf',
    category: 'Smart Home',
    icon: '🌡️',
    badge: 'HVAC',
    accentColor: '#0284C7',
    screens: ['Temperature Dial Controller', 'Humidity & Air Quality Index', 'Weekly Schedule Curve', 'Eco Energy Savings', 'Filter Replacement Meter'],
    endpoints: [
      { method: 'GET', path: '/api/v1/hvac/status' },
      { method: 'PUT', path: '/api/v1/hvac/temperature' },
      { method: 'GET', path: '/api/v1/hvac/schedule' }
    ],
    dbTables: ['thermostats', 'schedules', 'energy_reports', 'air_quality'],
    initialPrompt: 'Build a smart thermostat app with circular radial target temperature dial (65°F - 78°F), Heat/Cool/Eco mode buttons, humidity percentage indicator, and filter wear bar.',
    tags: ['Thermostat', 'HVAC', 'Climate', 'Energy'],
    stats: { users: '33.0k', rating: '4.90', compileSpeed: '1.1s' },
    overview: 'Modern smart thermostat interface with circular capacitive temperature dials, room air quality indexes, and HVAC filter life meters.'
  }
];

export const TEMPLATES_COUNT = TEMPLATES_DATA.length;
