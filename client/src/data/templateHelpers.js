// client/src/data/templateHelpers.js
// Advanced Generators for Flutter 3.24 Dart, Express REST APIs & SQLite3 Schemas

export function generateFlutterCode(template) {
  const colorHex = template.accentColor ? template.accentColor.replace('#', '') : '4F46E5';
  const screensList = template.screens || ['HomeScreen', 'DetailScreen', 'CartScreen', 'ProfileScreen'];
  
  return `import 'package:flutter/material.dart';

void main() {
  runApp(const ${toPascalCase(template.slug || 'Veyqora')}App());
}

class ${toPascalCase(template.slug || 'Veyqora')}App extends StatelessWidget {
  const ${toPascalCase(template.slug || 'Veyqora')}App({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '${template.name}',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        useMaterial3: true,
        colorScheme: ColorScheme.fromSeed(
          seedColor: const Color(0xFF${colorHex}),
          brightness: Brightness.light,
        ),
        fontFamily: 'Inter',
      ),
      initialRoute: '/',
      routes: {
        '/': (context) => const HomeScreen(),
${screensList.slice(1).map(s => `        '/${s.toLowerCase().replace(/\\s+/g, '-')}': (context) => const ${toPascalCase(s)}Screen(),`).join('\n')}
      },
    );
  }
}

class HomeScreen extends StatefulWidget {
  const HomeScreen({super.key});

  @override
  State<HomeScreen> createState() => _HomeScreenState();
}

class _HomeScreenState extends State<HomeScreen> {
  int _activeNavIndex = 0;
  int _actionCount = 0;
  String _activeCategory = 'All';

  final List<Map<String, dynamic>> _catalogItems = [
    {'title': '${template.name} Pro', 'subtitle': '${template.tagline}', 'rating': '${template.stats?.rating || 4.9}', 'badge': 'Featured'},
    {'title': 'Standard Tier', 'subtitle': 'Verified Production Engine', 'rating': '4.8', 'badge': 'Popular'},
    {'title': 'Enterprise Fleet', 'subtitle': 'High-Concurrency Sync', 'rating': '5.0', 'badge': 'Verified'},
  ];

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    
    return Scaffold(
      appBar: AppBar(
        title: Text('${template.name}', style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 18)),
        actions: [
          IconButton(
            icon: Badge(
              label: Text('$_actionCount'),
              child: const Icon(Icons.notifications_outlined),
            ),
            onPressed: () {
              setState(() => _actionCount++);
              ScaffoldMessenger.of(context).showSnackBar(
                const SnackBar(content: Text('Action registered in local SQLite state')),
              );
            },
          ),
        ],
      ),
      body: ListView(
        padding: const EdgeInsets.all(16.0),
        children: [
          // Hero Banner
          Container(
            padding: const EdgeInsets.all(20.0),
            decoration: BoxDecoration(
              gradient: LinearGradient(
                colors: [theme.colorScheme.primary, theme.colorScheme.primary.withOpacity(0.8)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(24.0),
              boxShadow: [
                BoxShadow(color: theme.colorScheme.primary.withOpacity(0.3), blurRadius: 16, offset: const Offset(0, 8)),
              ],
            ),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.white.withOpacity(0.2),
                    borderRadius: BorderRadius.circular(12),
                  ),
                  child: Text('${template.badge}', style: const TextStyle(color: Colors.white, fontSize: 11, fontWeight: FontWeight.bold)),
                ),
                const SizedBox(height: 12),
                Text(
                  '${template.tagline}',
                  style: const TextStyle(color: Colors.white, fontSize: 18, fontWeight: FontWeight.bold, height: 1.3),
                ),
                const SizedBox(height: 16),
                ElevatedButton.icon(
                  onPressed: () => setState(() => _actionCount++),
                  icon: const Icon(Icons.flash_on, size: 16),
                  label: const Text('Execute Action'),
                  style: ElevatedButton.styleFrom(
                    backgroundColor: Colors.white,
                    foregroundColor: theme.colorScheme.primary,
                    shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(14)),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 24),

          // Catalog List
          Text('Core Modules (${screensList.length} Screens)', style: theme.textTheme.titleMedium?.copyWith(fontWeight: FontWeight.bold)),
          const SizedBox(height: 12),
          ..._catalogItems.map((item) => Card(
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
            elevation: 0.5,
            child: ListTile(
              contentPadding: const EdgeInsets.symmetric(horizontal: 16, vertical: 8),
              leading: CircleAvatar(
                backgroundColor: theme.colorScheme.primaryContainer,
                child: Text('${template.icon}'),
              ),
              title: Text(item['title'] as String, style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14)),
              subtitle: Text(item['subtitle'] as String, style: TextStyle(color: Colors.grey.shade600, fontSize: 12)),
              trailing: ElevatedButton(
                onPressed: () {
                  setState(() => _actionCount++);
                },
                style: ElevatedButton.styleFrom(
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
                child: const Text('Open'),
              ),
            ),
          )),
        ],
      ),
      bottomNavigationBar: NavigationBar(
        selectedIndex: _activeNavIndex,
        onDestinationSelected: (idx) => setState(() => _activeNavIndex = idx),
        destinations: const [
          NavigationDestination(icon: Icon(Icons.home_outlined), selectedIcon: Icon(Icons.home), label: 'Home'),
          NavigationDestination(icon: Icon(Icons.dashboard_outlined), selectedIcon: Icon(Icons.dashboard), label: 'Explore'),
          NavigationDestination(icon: Icon(Icons.receipt_long_outlined), selectedIcon: Icon(Icons.receipt_long), label: 'Activity'),
          NavigationDestination(icon: Icon(Icons.person_outline), selectedIcon: Icon(Icons.person), label: 'Profile'),
        ],
      ),
    );
  }
}
`;
}

export function generateExpressCode(template) {
  const routes = template.endpoints || [
    { method: 'GET', path: '/api/v1/catalog' },
    { method: 'POST', path: '/api/v1/orders' }
  ];

  return `// server/routes/${template.slug || 'app'}.js
import express from 'express';
import sqlite3 from 'sqlite3';
import { open } from 'sqlite';

const router = express.Router();

// Initialize SQLite Connection
const dbPromise = open({
  filename: './database.sqlite',
  driver: sqlite3.Database
});

${routes.map(r => {
  if (r.method === 'GET') {
    return `// ${r.method} ${r.path}
router.get('${r.path.replace('/api/v1', '')}', async (req, res) => {
  try {
    const db = await dbPromise;
    const records = await db.all('SELECT * FROM ${template.dbTables?.[0] || 'items'} LIMIT 50');
    res.json({
      success: true,
      timestamp: new Date().toISOString(),
      count: records.length,
      data: records
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});`;
  } else if (r.method === 'POST') {
    return `// ${r.method} ${r.path}
router.post('${r.path.replace('/api/v1', '')}', async (req, res) => {
  try {
    const db = await dbPromise;
    const payload = req.body;
    const result = await db.run(
      'INSERT INTO ${template.dbTables?.[0] || 'records'} (payload, created_at) VALUES (?, datetime("now"))',
      [JSON.stringify(payload)]
    );
    res.status(201).json({
      success: true,
      insertedId: result.lastID,
      message: 'Record successfully committed to SQLite'
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
});`;
  } else {
    return `// ${r.method} ${r.path}
router.put('${r.path.replace('/api/v1', '')}', async (req, res) => {
  res.json({ success: true, updated: true });
});`;
  }
}).join('\n\n')}

export default router;`;
}

export function generateSqlSchema(template) {
  const tables = template.dbTables || ['users', 'records', 'transactions'];
  
  return `-- database/migrations/${template.slug || 'app'}_schema.sql
-- Relational SQLite3 Schema with WAL Mode & Foreign Keys

PRAGMA foreign_keys = ON;
PRAGMA journal_mode = WAL;

${tables.map((table, idx) => `CREATE TABLE IF NOT EXISTS ${table} (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  uuid TEXT NOT NULL UNIQUE,
  ${idx === 0 ? 'name TEXT NOT NULL,\n  status TEXT DEFAULT "ACTIVE",\n  metadata JSON' : 'parent_id INTEGER REFERENCES ' + tables[0] + '(id) ON DELETE CASCADE,\n  amount REAL DEFAULT 0.0,\n  details TEXT'} ,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_${table}_uuid ON ${table}(uuid);
`).join('\n')}
-- Seed Sample Initial Records
INSERT OR IGNORE INTO ${tables[0]} (id, uuid, name, status, metadata)
VALUES (1, 'rec_init_001', '${template.name} Starter Record', 'ACTIVE', '{"verified": true}');
`;
}

function toPascalCase(str) {
  return str
    .replace(/[^a-zA-Z0-9]/g, ' ')
    .split(' ')
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join('');
}
