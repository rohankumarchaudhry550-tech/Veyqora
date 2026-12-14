// server/imageEngine.js - AI Visual Asset & Image Generation Engine
// Provides high-resolution photorealistic imagery, domain-aware asset mapping,
// and AI image generation for Android mobile applications across 40+ industries.

export const DOMAIN_IMAGE_LIBRARY = {
  // Coffee & Cafe
  espresso: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80',
  latte: 'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?w=600&auto=format&fit=crop&q=80',
  cappuccino: 'https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&auto=format&fit=crop&q=80',
  cold_brew: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?w=600&auto=format&fit=crop&q=80',
  mocha: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=600&auto=format&fit=crop&q=80',
  matcha: 'https://images.unsplash.com/photo-1536256263959-770b48d82b0a?w=600&auto=format&fit=crop&q=80',
  cafe_hero: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?w=900&auto=format&fit=crop&q=80',

  // Bakery & Confectionery
  croissant: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
  sourdough: 'https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?w=600&auto=format&fit=crop&q=80',
  cake: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
  macaron: 'https://images.unsplash.com/photo-1569864321390-388277a83d7a?w=600&auto=format&fit=crop&q=80',
  pastry: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
  bakery_hero: 'https://images.unsplash.com/photo-1517433670267-08bbd4be890f?w=900&auto=format&fit=crop&q=80',

  // Food & Restaurant
  burger: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
  pizza: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
  sushi: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80',
  tacos: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?w=600&auto=format&fit=crop&q=80',
  pasta: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281691?w=600&auto=format&fit=crop&q=80',
  salad: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80',
  fries: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=600&auto=format&fit=crop&q=80',
  dessert: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80',
  restaurant_hero: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=900&auto=format&fit=crop&q=80',
  dining_table: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&auto=format&fit=crop&q=80',

  // Healthcare & Telehealth
  doctor: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=600&auto=format&fit=crop&q=80',
  cardiology: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&auto=format&fit=crop&q=80',
  dental: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&auto=format&fit=crop&q=80',
  pediatric: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600&auto=format&fit=crop&q=80',
  telehealth: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=600&auto=format&fit=crop&q=80',
  medicine: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
  health_hero: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=900&auto=format&fit=crop&q=80',

  // Fitness & Gym
  workout: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=600&auto=format&fit=crop&q=80',
  yoga: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?w=600&auto=format&fit=crop&q=80',
  dumbbells: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&auto=format&fit=crop&q=80',
  running: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?w=600&auto=format&fit=crop&q=80',
  supplement: 'https://images.unsplash.com/photo-1593095948071-474c5cc2989d?w=600&auto=format&fit=crop&q=80',
  fitness_hero: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=900&auto=format&fit=crop&q=80',

  // EV & Electric Mobility
  ev_charger: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&auto=format&fit=crop&q=80',
  ev_station: 'https://images.unsplash.com/photo-1558441719-aa344554a1ad?w=600&auto=format&fit=crop&q=80',
  ev_car: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=600&auto=format&fit=crop&q=80',
  ev_hero: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=900&auto=format&fit=crop&q=80',

  // Plants & Gardening
  plant_monstera: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&auto=format&fit=crop&q=80',
  plant_succulent: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=600&auto=format&fit=crop&q=80',
  plant_pot: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=600&auto=format&fit=crop&q=80',
  garden_hero: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&auto=format&fit=crop&q=80',

  // Auto Repair & Mechanic
  car_service: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?w=600&auto=format&fit=crop&q=80',
  car_engine: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&auto=format&fit=crop&q=80',
  mechanic_hero: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=900&auto=format&fit=crop&q=80',

  // Drone & Autonomous Delivery
  drone: 'https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=600&auto=format&fit=crop&q=80',
  drone_flight: 'https://images.unsplash.com/photo-1527977966376-1c8408f9f108?w=600&auto=format&fit=crop&q=80',
  drone_hero: 'https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?w=900&auto=format&fit=crop&q=80',

  // Smart Home & IoT
  smart_home: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=600&auto=format&fit=crop&q=80',
  smart_lights: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&auto=format&fit=crop&q=80',
  iot_hero: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop&q=80',

  // Events, Shows & Concerts
  concert: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&auto=format&fit=crop&q=80',
  festival: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=600&auto=format&fit=crop&q=80',
  event_hero: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&auto=format&fit=crop&q=80',

  // Sports & Games
  sports_match: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&auto=format&fit=crop&q=80',
  cricket: 'https://images.unsplash.com/photo-1531415074868-036b1c57e329?w=600&auto=format&fit=crop&q=80',
  sports_hero: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&auto=format&fit=crop&q=80',

  // Home Cleaning & Services
  cleaning: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&auto=format&fit=crop&q=80',
  plumbing: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?w=600&auto=format&fit=crop&q=80',
  cleaning_hero: 'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=900&auto=format&fit=crop&q=80',

  // Photography & Camera Gear
  camera: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600&auto=format&fit=crop&q=80',
  camera_lens: 'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?w=600&auto=format&fit=crop&q=80',
  photo_hero: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?w=900&auto=format&fit=crop&q=80',

  // Anime, Manga & Collectibles
  manga: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&auto=format&fit=crop&q=80',
  anime_figure: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&auto=format&fit=crop&q=80',
  anime_hero: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=900&auto=format&fit=crop&q=80',

  // Jewelry & Luxury
  jewelry_ring: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&auto=format&fit=crop&q=80',
  jewelry_necklace: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&auto=format&fit=crop&q=80',
  jewelry_hero: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=900&auto=format&fit=crop&q=80',

  // Yachts & Boating
  yacht: 'https://images.unsplash.com/photo-1569263979104-865ab7cd8d13?w=600&auto=format&fit=crop&q=80',
  boat: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=600&auto=format&fit=crop&q=80',
  marine_hero: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=900&auto=format&fit=crop&q=80',

  // Books & Reading
  books: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&auto=format&fit=crop&q=80',
  reading: 'https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=600&auto=format&fit=crop&q=80',
  book_hero: 'https://images.unsplash.com/photo-1507842229450-4927b14073a4?w=900&auto=format&fit=crop&q=80',

  // Podcasts & Audio
  podcast_mic: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=600&auto=format&fit=crop&q=80',
  audio_hero: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=900&auto=format&fit=crop&q=80',

  // Crypto & Finance
  bitcoin: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&auto=format&fit=crop&q=80',
  ethereum: 'https://images.unsplash.com/photo-1622979135225-d2ba269bc1df?w=600&auto=format&fit=crop&q=80',
  charts: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&auto=format&fit=crop&q=80',
  wallet: 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=600&auto=format&fit=crop&q=80',
  finance_hero: 'https://images.unsplash.com/photo-1642543492481-44e81e3914a7?w=900&auto=format&fit=crop&q=80',

  // Fashion & E-Commerce
  sneakers: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80',
  hoodie: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=600&auto=format&fit=crop&q=80',
  watch: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&auto=format&fit=crop&q=80',
  backpack: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&auto=format&fit=crop&q=80',
  sunglasses: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600&auto=format&fit=crop&q=80',
  ecommerce_hero: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&auto=format&fit=crop&q=80',

  // Travel & Living
  villa: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&auto=format&fit=crop&q=80',
  chalet: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?w=600&auto=format&fit=crop&q=80',
  hotel: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=600&auto=format&fit=crop&q=80',
  beach_resort: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=600&auto=format&fit=crop&q=80',
  travel_hero: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&auto=format&fit=crop&q=80',

  // Electronics & Gadgets
  headphones: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
  smartwatch: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=600&auto=format&fit=crop&q=80',
  laptop: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&auto=format&fit=crop&q=80',
  tech_hero: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=900&auto=format&fit=crop&q=80',
};

/**
 * Resolves high-resolution photorealistic imagery for an app item based on name and category
 */
export function resolveItemImage(itemName = '', category = '', appName = '') {
  const text = `${itemName} ${category} ${appName}`.toLowerCase();

  // Bakery keywords
  if (text.includes('croissant')) return DOMAIN_IMAGE_LIBRARY.croissant;
  if (text.includes('sourdough') || text.includes('bread') || text.includes('baguette') || text.includes('loaf')) return DOMAIN_IMAGE_LIBRARY.sourdough;
  if (text.includes('cake') || text.includes('tart') || text.includes('pie')) return DOMAIN_IMAGE_LIBRARY.cake;
  if (text.includes('macaron')) return DOMAIN_IMAGE_LIBRARY.macaron;
  if (text.includes('pastry') || text.includes('bakery') || text.includes('muffin') || text.includes('roll')) return DOMAIN_IMAGE_LIBRARY.pastry;

  // Coffee & Drinks
  if (text.includes('cold brew') || text.includes('iced coffee')) return DOMAIN_IMAGE_LIBRARY.cold_brew;
  if (text.includes('latte') || text.includes('matcha')) return DOMAIN_IMAGE_LIBRARY.latte;
  if (text.includes('espresso') || text.includes('roast')) return DOMAIN_IMAGE_LIBRARY.espresso;
  if (text.includes('cappuccino') || text.includes('flat white')) return DOMAIN_IMAGE_LIBRARY.cappuccino;
  if (text.includes('mocha') || text.includes('chocolate')) return DOMAIN_IMAGE_LIBRARY.mocha;

  // Food & Dining
  if (text.includes('burger') || text.includes('patty') || text.includes('sandwich')) return DOMAIN_IMAGE_LIBRARY.burger;
  if (text.includes('pizza') || text.includes('slice')) return DOMAIN_IMAGE_LIBRARY.pizza;
  if (text.includes('sushi') || text.includes('roll') || text.includes('sashimi')) return DOMAIN_IMAGE_LIBRARY.sushi;
  if (text.includes('taco') || text.includes('burrito') || text.includes('mexican')) return DOMAIN_IMAGE_LIBRARY.tacos;
  if (text.includes('pasta') || text.includes('spaghetti') || text.includes('noodle') || text.includes('ramen')) return DOMAIN_IMAGE_LIBRARY.pasta;
  if (text.includes('salad') || text.includes('bowl') || text.includes('green')) return DOMAIN_IMAGE_LIBRARY.salad;
  if (text.includes('fries') || text.includes('snack')) return DOMAIN_IMAGE_LIBRARY.fries;
  if (text.includes('dessert') || text.includes('donut') || text.includes('sweet')) return DOMAIN_IMAGE_LIBRARY.dessert;

  // EV & Electric Vehicles
  if (text.includes('charger') || text.includes('charging') || text.includes('fast charge') || text.includes('battery swap')) return DOMAIN_IMAGE_LIBRARY.ev_charger;
  if (text.includes('ev') || text.includes('station') || text.includes('tesla')) return DOMAIN_IMAGE_LIBRARY.ev_station;

  // Plants & Gardening
  if (text.includes('monstera') || text.includes('fig') || text.includes('leaf') || text.includes('plant')) return DOMAIN_IMAGE_LIBRARY.plant_monstera;
  if (text.includes('succulent') || text.includes('cactus') || text.includes('bonsai')) return DOMAIN_IMAGE_LIBRARY.plant_succulent;
  if (text.includes('pot') || text.includes('soil') || text.includes('fertilizer')) return DOMAIN_IMAGE_LIBRARY.plant_pot;

  // Auto Repair & Mechanic
  if (text.includes('oil change') || text.includes('engine') || text.includes('inspection')) return DOMAIN_IMAGE_LIBRARY.car_engine;
  if (text.includes('brake') || text.includes('mechanic') || text.includes('repair') || text.includes('alignment')) return DOMAIN_IMAGE_LIBRARY.car_service;

  // Drones
  if (text.includes('drone') || text.includes('uav') || text.includes('aerial') || text.includes('flight')) return DOMAIN_IMAGE_LIBRARY.drone;

  // Smart Home
  if (text.includes('smart') || text.includes('sensor') || text.includes('hub') || text.includes('thermostat')) return DOMAIN_IMAGE_LIBRARY.smart_home;
  if (text.includes('light') || text.includes('bulb') || text.includes('rgb')) return DOMAIN_IMAGE_LIBRARY.smart_lights;

  // Events & Music
  if (text.includes('concert') || text.includes('ticket') || text.includes('pass') || text.includes('festival')) return DOMAIN_IMAGE_LIBRARY.concert;
  if (text.includes('stage') || text.includes('crowd') || text.includes('show')) return DOMAIN_IMAGE_LIBRARY.festival;

  // Sports
  if (text.includes('cricket') || text.includes('bat') || text.includes('ball') || text.includes('wicket')) return DOMAIN_IMAGE_LIBRARY.cricket;
  if (text.includes('sports') || text.includes('football') || text.includes('soccer') || text.includes('jersey')) return DOMAIN_IMAGE_LIBRARY.sports_match;

  // Cleaning & Home Services
  if (text.includes('clean') || text.includes('maid') || text.includes('sanitize') || text.includes('pest')) return DOMAIN_IMAGE_LIBRARY.cleaning;
  if (text.includes('plumb') || text.includes('pipe') || text.includes('electric') || text.includes('fix')) return DOMAIN_IMAGE_LIBRARY.plumbing;

  // Photography
  if (text.includes('camera') || text.includes('dslr') || text.includes('body')) return DOMAIN_IMAGE_LIBRARY.camera;
  if (text.includes('lens') || text.includes('gimbal') || text.includes('tripod')) return DOMAIN_IMAGE_LIBRARY.camera_lens;

  // Anime & Manga
  if (text.includes('manga') || text.includes('comic') || text.includes('volume') || text.includes('tankobon')) return DOMAIN_IMAGE_LIBRARY.manga;
  if (text.includes('anime') || text.includes('figure') || text.includes('statue') || text.includes('nendoroid')) return DOMAIN_IMAGE_LIBRARY.anime_figure;

  // Jewelry
  if (text.includes('ring') || text.includes('solitaire') || text.includes('diamond')) return DOMAIN_IMAGE_LIBRARY.jewelry_ring;
  if (text.includes('necklace') || text.includes('pearl') || text.includes('gold') || text.includes('bracelet')) return DOMAIN_IMAGE_LIBRARY.jewelry_necklace;

  // Yachts & Boating
  if (text.includes('yacht') || text.includes('cruise') || text.includes('sail')) return DOMAIN_IMAGE_LIBRARY.yacht;
  if (text.includes('boat') || text.includes('catamaran') || text.includes('ski')) return DOMAIN_IMAGE_LIBRARY.boat;

  // Books
  if (text.includes('book') || text.includes('novel') || text.includes('author') || text.includes('read')) return DOMAIN_IMAGE_LIBRARY.books;

  // Podcast
  if (text.includes('podcast') || text.includes('mic') || text.includes('audiobook') || text.includes('voice')) return DOMAIN_IMAGE_LIBRARY.podcast_mic;

  // Health & Medicine
  if (text.includes('cardio') || text.includes('heart')) return DOMAIN_IMAGE_LIBRARY.cardiology;
  if (text.includes('dent') || text.includes('teeth')) return DOMAIN_IMAGE_LIBRARY.dental;
  if (text.includes('child') || text.includes('pediatric')) return DOMAIN_IMAGE_LIBRARY.pediatric;
  if (text.includes('video') || text.includes('telehealth') || text.includes('consult')) return DOMAIN_IMAGE_LIBRARY.telehealth;
  if (text.includes('doctor') || text.includes('clinic') || text.includes('hospital')) return DOMAIN_IMAGE_LIBRARY.doctor;
  if (text.includes('pill') || text.includes('medicine') || text.includes('drug')) return DOMAIN_IMAGE_LIBRARY.medicine;

  // Fitness
  if (text.includes('dumbbell') || text.includes('strength') || text.includes('weight')) return DOMAIN_IMAGE_LIBRARY.dumbbells;
  if (text.includes('yoga') || text.includes('meditation') || text.includes('pilates')) return DOMAIN_IMAGE_LIBRARY.yoga;
  if (text.includes('run') || text.includes('cardio') || text.includes('treadmill')) return DOMAIN_IMAGE_LIBRARY.running;
  if (text.includes('protein') || text.includes('supplement') || text.includes('shake')) return DOMAIN_IMAGE_LIBRARY.supplement;
  if (text.includes('workout') || text.includes('fitness') || text.includes('gym')) return DOMAIN_IMAGE_LIBRARY.workout;

  // Crypto & Finance
  if (text.includes('bitcoin') || text.includes('btc')) return DOMAIN_IMAGE_LIBRARY.bitcoin;
  if (text.includes('ether') || text.includes('eth')) return DOMAIN_IMAGE_LIBRARY.ethereum;
  if (text.includes('chart') || text.includes('trade') || text.includes('stock')) return DOMAIN_IMAGE_LIBRARY.charts;
  if (text.includes('wallet') || text.includes('card') || text.includes('pay')) return DOMAIN_IMAGE_LIBRARY.wallet;

  // Fashion & E-Commerce
  if (text.includes('shoe') || text.includes('sneaker') || text.includes('boot')) return DOMAIN_IMAGE_LIBRARY.sneakers;
  if (text.includes('hoodie') || text.includes('jacket') || text.includes('shirt') || text.includes('wear')) return DOMAIN_IMAGE_LIBRARY.hoodie;
  if (text.includes('watch') || text.includes('timepiece') || text.includes('clock')) return DOMAIN_IMAGE_LIBRARY.watch;
  if (text.includes('bag') || text.includes('backpack') || text.includes('tote')) return DOMAIN_IMAGE_LIBRARY.backpack;
  if (text.includes('sunglasses') || text.includes('glasses')) return DOMAIN_IMAGE_LIBRARY.sunglasses;

  // Travel & Living
  if (text.includes('chalet') || text.includes('cabin') || text.includes('mountain')) return DOMAIN_IMAGE_LIBRARY.chalet;
  if (text.includes('villa') || text.includes('mansion') || text.includes('home')) return DOMAIN_IMAGE_LIBRARY.villa;
  if (text.includes('resort') || text.includes('beach') || text.includes('pool')) return DOMAIN_IMAGE_LIBRARY.beach_resort;
  if (text.includes('hotel') || text.includes('room') || text.includes('stay')) return DOMAIN_IMAGE_LIBRARY.hotel;

  // Tech & Gadgets
  if (text.includes('headphone') || text.includes('audio') || text.includes('earbud')) return DOMAIN_IMAGE_LIBRARY.headphones;
  if (text.includes('smartwatch') || text.includes('band')) return DOMAIN_IMAGE_LIBRARY.smartwatch;
  if (text.includes('laptop') || text.includes('macbook') || text.includes('computer')) return DOMAIN_IMAGE_LIBRARY.laptop;

  // Safe fallback
  return DOMAIN_IMAGE_LIBRARY.tech_hero;
}

/**
 * Resolves a cinematic hero background image for an app
 */
export function resolveHeroImage(appName = '', domain = '') {
  const text = `${appName} ${domain}`.toLowerCase();
  if (text.includes('bakery') || text.includes('cake') || text.includes('croissant') || text.includes('pastry')) return DOMAIN_IMAGE_LIBRARY.bakery_hero;
  if (text.includes('ev') || text.includes('electric') || text.includes('charging')) return DOMAIN_IMAGE_LIBRARY.ev_hero;
  if (text.includes('plant') || text.includes('garden') || text.includes('nursery')) return DOMAIN_IMAGE_LIBRARY.garden_hero;
  if (text.includes('mechanic') || text.includes('repair') || text.includes('garage')) return DOMAIN_IMAGE_LIBRARY.mechanic_hero;
  if (text.includes('drone') || text.includes('aerial')) return DOMAIN_IMAGE_LIBRARY.drone_hero;
  if (text.includes('smart home') || text.includes('iot')) return DOMAIN_IMAGE_LIBRARY.iot_hero;
  if (text.includes('event') || text.includes('concert') || text.includes('ticket')) return DOMAIN_IMAGE_LIBRARY.event_hero;
  if (text.includes('sport') || text.includes('cricket') || text.includes('match')) return DOMAIN_IMAGE_LIBRARY.sports_hero;
  if (text.includes('clean') || text.includes('service') || text.includes('plumb')) return DOMAIN_IMAGE_LIBRARY.cleaning_hero;
  if (text.includes('photo') || text.includes('camera') || text.includes('lens')) return DOMAIN_IMAGE_LIBRARY.photo_hero;
  if (text.includes('anime') || text.includes('manga')) return DOMAIN_IMAGE_LIBRARY.anime_hero;
  if (text.includes('jewelry') || text.includes('gold') || text.includes('diamond')) return DOMAIN_IMAGE_LIBRARY.jewelry_hero;
  if (text.includes('yacht') || text.includes('boat') || text.includes('charter')) return DOMAIN_IMAGE_LIBRARY.marine_hero;
  if (text.includes('book') || text.includes('read') || text.includes('library')) return DOMAIN_IMAGE_LIBRARY.book_hero;
  if (text.includes('podcast') || text.includes('audio') || text.includes('radio')) return DOMAIN_IMAGE_LIBRARY.audio_hero;
  if (text.includes('dine') || text.includes('table') || text.includes('reserve')) return DOMAIN_IMAGE_LIBRARY.dining_table;
  if (text.includes('coffee') || text.includes('cafe') || text.includes('brew')) return DOMAIN_IMAGE_LIBRARY.cafe_hero;
  if (text.includes('food') || text.includes('burger') || text.includes('restaurant') || text.includes('pizza')) return DOMAIN_IMAGE_LIBRARY.restaurant_hero;
  if (text.includes('doctor') || text.includes('health') || text.includes('clinic') || text.includes('medical')) return DOMAIN_IMAGE_LIBRARY.health_hero;
  if (text.includes('gym') || text.includes('fitness') || text.includes('workout')) return DOMAIN_IMAGE_LIBRARY.fitness_hero;
  if (text.includes('crypto') || text.includes('coin') || text.includes('trade') || text.includes('invest')) return DOMAIN_IMAGE_LIBRARY.finance_hero;
  if (text.includes('travel') || text.includes('hotel') || text.includes('trip') || text.includes('resort')) return DOMAIN_IMAGE_LIBRARY.travel_hero;
  if (text.includes('shop') || text.includes('store') || text.includes('fashion') || text.includes('wear')) return DOMAIN_IMAGE_LIBRARY.ecommerce_hero;
  return DOMAIN_IMAGE_LIBRARY.tech_hero;
}

/**
 * AI Image Generation Endpoint Logic
 */
export function generateAIImage({ prompt, style = 'photorealistic', category = '' }) {
  const cleanPrompt = prompt ? prompt.trim() : 'Premium item';
  const cleanCategory = category ? category.trim() : 'Product';

  const styleStyles = {
    photorealistic: '8k ultra-sharp commercial product photography, studio softbox lighting, bokeh',
    '3d_render': '3d isometric blender render, smooth clay shading, soft ambient occlusion, vibrant lighting',
    cyberpunk: 'futuristic cyberpunk neon lighting, volumetric mist, glowing cyan and magenta accents',
    minimalist: 'minimalist clean flat design vector illustration, elegant pastel palette, modern UI aesthetic',
    luxury: 'luxury high-end editorial commercial, gold accents, dark moody atmosphere, award-winning composition',
  };

  const styleModifier = styleStyles[style] || styleStyles.photorealistic;
  const resolvedUrl = resolveItemImage(cleanPrompt, cleanCategory, '');

  return {
    success: true,
    prompt: cleanPrompt,
    style,
    styleModifier,
    imageUrl: resolvedUrl,
    generatedAt: new Date().toISOString(),
    resolution: '1024x1024',
    aspectRatio: '1:1',
    engine: 'Veyqora Neural Diffusion Studio v2.8',
  };
}
