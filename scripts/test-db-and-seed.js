import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { MenuItem } from '../models/MenuItem.js';

dotenv.config();

const MENU_ITEMS = [
  { name: 'Foie Gras Terrine', description: 'Duck liver terrine, fig compote, toasted brioche', price: 3200, category: 'Starter', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', rating: 4.9, isPopular: true },
  { name: 'French Onion Soup', description: 'Caramelized onions, gruyère crouton, rich beef broth', price: 1400, category: 'Starter', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', rating: 4.7, isPopular: false },
  { name: 'Seared Scallops', description: 'Hokkaido scallops, cauliflower purée, caviar beurre blanc', price: 3800, category: 'Starter', image: 'https://images.unsplash.com/photo-1559847844-d72142617999?w=400', rating: 4.8, isPopular: true },
  { name: 'Grilled Atlantic Salmon', description: 'Salmon fillet, lemon beurre blanc, seasonal vegetables', price: 2800, category: 'Main Course', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', rating: 4.8, isPopular: true },
  { name: 'Beef Tenderloin', description: 'Prime cut, red wine reduction, truffle mashed potato', price: 4200, category: 'Main Course', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', rating: 4.9, isPopular: true },
  { name: 'Duck Confit', description: 'Slow-cooked duck leg, orange glaze, roasted potatoes', price: 3200, category: 'Main Course', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400', rating: 4.7, isPopular: false },
  { name: 'Wild Mushroom Risotto', description: 'Arborio rice, porcini, parmesan, white truffle oil', price: 2200, category: 'Main Course', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400', rating: 4.7, isPopular: true },
  { name: 'Rack of Lamb', description: 'Herb-crusted lamb, mint jus, roasted root vegetables', price: 3800, category: 'Main Course', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', rating: 4.8, isPopular: true },
  { name: 'Crème Brûlée', description: 'Classic French custard, caramelized sugar crust, vanilla bean', price: 750, category: 'Dessert', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400', rating: 4.9, isPopular: true },
  { name: 'Chocolate Fondant', description: 'Warm molten chocolate cake, vanilla ice cream, berry coulis', price: 850, category: 'Dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400', rating: 4.8, isPopular: true },
  { name: 'Soufflé au Grand Marnier', description: 'Light orange liqueur soufflé, crème anglaise', price: 950, category: 'Dessert', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400', rating: 4.9, isPopular: false },
  { name: 'Champagne Brut', description: 'Moët & Chandon, crisp bubbles, citrus notes', price: 1800, category: 'Drinks', image: 'https://images.unsplash.com/photo-1594378846083-ef65227aabe1?w=400', rating: 4.8, isPopular: true },
  { name: 'Bordeaux Reserve', description: 'Château Margaux 2015, full-bodied red', price: 2400, category: 'Drinks', image: 'https://images.unsplash.com/photo-1510812431400-574042155591?w=400', rating: 4.9, isPopular: false },
  { name: "Chef's Tasting Menu", description: 'Seven-course journey curated by Executive Chef — seasonal ingredients', price: 12500, category: 'Special', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400', rating: 5.0, isPopular: true },
];

const uri = process.env.MONGODB_URI;

if (!uri) {
  console.error('❌ MONGODB_URI not set in .env');
  process.exit(1);
}

console.log('🔗 Testing connection...');
console.log('   Database:', uri.includes('/') ? uri.split('/').pop()?.split('?')[0] : 'unknown');

try {
  await mongoose.connect(uri);
  console.log('✅ MongoDB Connected successfully');
  console.log('   Host:', mongoose.connection.host);
  console.log('   DB:', mongoose.connection.name);

  const count = await MenuItem.countDocuments();
  console.log(`📋 Existing menu items: ${count}`);

  if (count === 0) {
    const inserted = await MenuItem.insertMany(MENU_ITEMS);
    console.log(`✅ Added ${inserted.length} menu items to "${mongoose.connection.name}.menuitems"`);
  } else {
    console.log('ℹ️  Menu already has items — skipping seed');
    const sample = await MenuItem.find().limit(3).select('name category price');
    sample.forEach((item) => console.log(`   • ${item.name} (${item.category})`));
  }

  await mongoose.disconnect();
  console.log('✅ Done — connection test passed');
  process.exit(0);
} catch (err) {
  console.error('❌ Connection failed:', err.message);
  process.exit(1);
}
