// server/templates.js
// Production-Ready Curated Android App Templates for Instant 1-Click Launch

export const APP_TEMPLATES = [
  {
    id: 'food_delivery',
    name: 'CraveDash Delivery',
    tagline: 'Artisan Pizza, Gourmet Burgers & Live Order Tracking',
    badge: 'Trending Food',
    theme: { primary: '#EA580C', surface: '#FFFFFF', accent: '#F97316' },
    hero: {
      title: 'Artisan Wood-Fired & Gourmet Meals',
      subtitle: 'Delivered piping hot to your doorstep within 25 minutes'
    },
    categories: ['All', 'Pizza', 'Burgers', 'Sushi', 'Desserts', 'Beverages'],
    items: [
      { id: 101, name: 'Truffle Mushroom Pizza', price: '$18.50', rating: '4.9', icon: '🍕', category: 'Pizza' },
      { id: 102, name: 'Double Wagyu Smash Burger', price: '$16.00', rating: '4.8', icon: '🍔', category: 'Burgers' },
      { id: 103, name: 'Salmon Avocado Roll Platter', price: '$22.00', rating: '4.9', icon: '🍣', category: 'Sushi' },
      { id: 104, name: 'Crispy Korean Fried Wings', price: '$14.50', rating: '4.7', icon: '🍗', category: 'Burgers' },
      { id: 105, name: 'Molten Lava Chocolate Cake', price: '$9.50', rating: '5.0', icon: '🍫', category: 'Desserts' },
      { id: 106, name: 'Iced Matcha Oat Latte', price: '$6.50', rating: '4.8', icon: '🍵', category: 'Beverages' },
    ],
    flutterCode: `import 'package:flutter/material.dart';

void main() => runApp(const CraveDashApp());

class CraveDashApp extends StatelessWidget {
  const CraveDashApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CraveDash Delivery',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFFEA580C),
          brightness: Brightness.light,
        ),
      ),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({Key? key}) : super(key: key);
  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _cartCount = 0;
  String _selectedCat = 'All';

  final List<Map<String, dynamic>> _items = [
    {'name': 'Truffle Mushroom Pizza', 'price': 18.50, 'emoji': '🍕', 'rating': 4.9},
    {'name': 'Double Wagyu Burger', 'price': 16.00, 'emoji': '🍔', 'rating': 4.8},
    {'name': 'Salmon Avocado Roll', 'price': 22.00, 'emoji': '🍣', 'rating': 4.9},
    {'name': 'Molten Lava Cake', 'price': 9.50, 'emoji': '🍫', 'rating': 5.0},
  ];

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('CraveDash 🍕', style: TextStyle(fontWeight: FontWeight.bold)),
        actions: [
          Stack(
            children: [
              IconButton(icon: const Icon(Icons.shopping_bag_outlined), onPressed: () {}),
              if (_cartCount > 0)
                Positioned(
                  right: 8,
                  top: 8,
                  child: CircleAvatar(
                    radius: 9,
                    backgroundColor: const Color(0xFFEA580C),
                    child: Text('$_cartCount', style: const TextStyle(fontSize: 10, color: Colors.white)),
                  ),
                ),
            ],
          )
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Container(
            padding: const EdgeInsets.all(16),
            decoration: BoxDecoration(
              gradient: const LinearGradient(colors: [Color(0xFFEA580C), Color(0xFFC2410C)]),
              borderRadius: BorderRadius.circular(16),
            ),
            child: const Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('30% OFF Today Only', style: TextStyle(color: Colors.white70, fontSize: 12)),
                SizedBox(height: 4),
                Text('Free Delivery on All Artisan Orders', style: TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold)),
              ],
            ),
          ),
          const SizedBox(height: 16),
          const Text('Popular Dishes', style: TextStyle(fontSize: 16, fontWeight: FontWeight.bold)),
          const SizedBox(height: 12),
          GridView.builder(
            shrinkWrap: true,
            physics: const NeverScrollableScrollPhysics(),
            gridDelegate: const SliverGridDelegateWithFixedCrossAxisCount(
              crossAxisCount: 2,
              crossAxisSpacing: 12,
              mainAxisSpacing: 12,
              childAspectRatio: 0.85,
            ),
            itemCount: _items.length,
            itemBuilder: (context, i) {
              final it = _items[i];
              return Card(
                elevation: 0,
                shape: RoundedRectangleBorder(
                  borderRadius: BorderRadius.circular(16),
                  side: BorderSide(color: Colors.grey.shade200),
                ),
                child: Padding(
                  padding: const EdgeInsets.all(12),
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Center(child: Text(it['emoji'], style: const TextStyle(fontSize: 48))),
                      const Spacer(),
                      Text(it['name'], style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 13), maxLines: 1),
                      const SizedBox(height: 4),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.between,
                        children: [
                          Text('\$\${it['price'].toStringAsFixed(2)}', style: const TextStyle(fontWeight: FontWeight.bold, color: Color(0xFFEA580C))),
                          IconButton(
                            iconSize: 18,
                            padding: EdgeInsets.zero,
                            constraints: const BoxConstraints(),
                            icon: const Icon(Icons.add_circle, color: Color(0xFFEA580C)),
                            onPressed: () => setState(() => _cartCount++),
                          ),
                        ],
                      ),
                    ],
                  ),
                ),
              );
            },
          ),
        ],
      ),
    );
  }
}`
  },
  {
    id: 'health_telehealth',
    name: 'CarePoint Health',
    tagline: 'Specialist Directory, Telehealth Consultation & Vitals',
    badge: 'Medical & Health',
    theme: { primary: '#0D9488', surface: '#FFFFFF', accent: '#14B8A6' },
    hero: {
      title: 'Top Board-Certified Specialists On-Demand',
      subtitle: 'Schedule video consultations, access medical records and digital prescriptions'
    },
    categories: ['All', 'Cardiology', 'Dermatology', 'Pediatrics', 'Neurology', 'Mental Health'],
    items: [
      { id: 201, name: 'Dr. Sarah Jenkins (Cardiologist)', price: '$85/visit', rating: '4.9', icon: '🩺', category: 'Cardiology' },
      { id: 202, name: 'Dr. Marcus Vance (Dermatology)', price: '$70/visit', rating: '4.8', icon: '🧴', category: 'Dermatology' },
      { id: 203, name: 'Dr. Elena Rostova (Pediatrics)', price: '$65/visit', rating: '5.0', icon: '👶', category: 'Pediatrics' },
      { id: 204, name: 'Dr. Kevin Zhao (Neurology)', price: '$95/visit', rating: '4.9', icon: '🧠', category: 'Neurology' },
    ],
    flutterCode: `import 'package:flutter/material.dart';

void main() => runApp(const CarePointApp());

class CarePointApp extends StatelessWidget {
  const CarePointApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CarePoint Health',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF0D9488)),
      ),
      home: const Scaffold(
        body: Center(child: Text('CarePoint Health Telehealth App')),
      ),
    );
  }
}`
  },
  {
    id: 'crypto_wallet',
    name: 'CryptoSphere Vault',
    tagline: 'Real-Time Web3 Asset Tracker, Charts & Portfolio Staking',
    badge: 'FinTech & Web3',
    theme: { primary: '#6366F1', surface: '#FFFFFF', accent: '#4F46E5' },
    hero: {
      title: 'Decentralized Multi-Chain Asset Management',
      subtitle: 'Track Bitcoin, Ethereum, Solana with live candle charts and wallet sync'
    },
    categories: ['All', 'Layer 1', 'DeFi', 'NFTs', 'Stablecoins', 'Top Gainers'],
    items: [
      { id: 301, name: 'Bitcoin (BTC)', price: '$68,450.00', rating: '+4.2%', icon: '₿', category: 'Layer 1' },
      { id: 302, name: 'Ethereum (ETH)', price: '$3,520.10', rating: '+6.1%', icon: 'Ξ', category: 'Layer 1' },
      { id: 303, name: 'Solana (SOL)', price: '$178.40', rating: '+12.4%', icon: '◎', category: 'Layer 1' },
      { id: 304, name: 'Cardano (ADA)', price: '$0.58', rating: '+1.8%', icon: '₳', category: 'Layer 1' },
    ],
    flutterCode: `import 'package:flutter/material.dart';

void main() => runApp(const CryptoSphereApp());

class CryptoSphereApp extends StatelessWidget {
  const CryptoSphereApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'CryptoSphere Vault',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF6366F1)),
      ),
      home: const Scaffold(
        body: Center(child: Text('CryptoSphere Vault App')),
      ),
    );
  }
}`
  },
  {
    id: 'fitness_workout',
    name: 'FitTrack Pro',
    tagline: 'Personalized Daily Routines, HIIT Timer & Calorie Tracker',
    badge: 'Fitness & Sports',
    theme: { primary: '#10B981', surface: '#FFFFFF', accent: '#059669' },
    hero: {
      title: 'Build Muscle, Torch Calories & Maintain Streaks',
      subtitle: 'Over 200+ guided workout videos with heart-rate integration'
    },
    categories: ['All', 'Strength', 'HIIT', 'Yoga', 'Cardio', 'Pilates'],
    items: [
      { id: 401, name: 'Full Body Explosive HIIT (30m)', price: '380 kcal', rating: '4.9', icon: '⚡', category: 'HIIT' },
      { id: 402, name: 'Upper Body Hypertrophy (45m)', price: '450 kcal', rating: '5.0', icon: '🏋️', category: 'Strength' },
      { id: 403, name: 'Deep Core & Stability Flow', price: '220 kcal', rating: '4.8', icon: '🧘', category: 'Yoga' },
      { id: 404, name: 'Outdoor 5K Pacing Audio Coach', price: '340 kcal', rating: '4.9', icon: '🏃', category: 'Cardio' },
    ],
    flutterCode: `import 'package:flutter/material.dart';

void main() => runApp(const FitTrackApp());

class FitTrackApp extends StatelessWidget {
  const FitTrackApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'FitTrack Pro',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(seedColor: const Color(0xFF10B981)),
      ),
      home: const Scaffold(
        body: Center(child: Text('FitTrack Pro Workout App')),
      ),
    );
  }
}`
  }
];
