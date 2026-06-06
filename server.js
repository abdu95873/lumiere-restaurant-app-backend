import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import menuRoutes from './routes/menu.js';
import reservationRoutes from './routes/reservation.js';
import orderRoutes from './routes/order.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

const normalizeOrigin = (url) => {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) return trimmed;
  return `https://${trimmed}`;
};

const allowedOrigins = [
  'http://localhost:5173',
  ...(process.env.CLIENT_URL || '')
    .split(',')
    .map(normalizeOrigin)
    .filter(Boolean),
];

// Middleware
app.use(cors({
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error(`CORS blocked: ${origin}`));
    }
  },
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/menu', menuRoutes);
app.use('/api/reservations', reservationRoutes);
app.use('/api/orders', orderRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Restaurant API Running' });
});

// Seed demo data
app.get('/api/seed', async (req, res) => {
  try {
    const { MenuItem } = await import('./models/MenuItem.js');
    await MenuItem.deleteMany({});
    const items = [
      { name: 'Grilled Salmon', description: 'Atlantic salmon, lemon butter, seasonal vegetables', price: 2800, category: 'Main Course', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400', rating: 4.8, isPopular: true },
      { name: 'Beef Tenderloin', description: 'Prime cut beef, red wine reduction, truffle mash', price: 4200, category: 'Main Course', image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400', rating: 4.9, isPopular: true },
      { name: 'Caesar Salad', description: 'Romaine lettuce, parmesan, croutons, caesar dressing', price: 980, category: 'Starter', image: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400', rating: 4.6, isPopular: false },
      { name: 'Mushroom Risotto', description: 'Arborio rice, wild mushrooms, parmesan, white wine', price: 1800, category: 'Main Course', image: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400', rating: 4.7, isPopular: true },
      { name: 'Lobster Bisque', description: 'Creamy lobster soup, fresh herbs, cream swirl', price: 1400, category: 'Starter', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400', rating: 4.8, isPopular: false },
      { name: 'Crème Brûlée', description: 'Classic French custard, caramelized sugar crust', price: 750, category: 'Dessert', image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400', rating: 4.9, isPopular: true },
      { name: 'Duck Confit', description: 'Slow-cooked duck leg, orange glaze, roasted potatoes', price: 3200, category: 'Main Course', image: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c3?w=400', rating: 4.7, isPopular: false },
      { name: 'Chocolate Fondant', description: 'Warm chocolate cake, vanilla ice cream, berry coulis', price: 850, category: 'Dessert', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400', rating: 4.8, isPopular: true },
      { name: 'Tom Yum Soup', description: 'Thai spiced soup, shrimp, mushrooms, lemongrass', price: 900, category: 'Starter', image: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400', rating: 4.5, isPopular: false },
      { name: 'Lamb Chops', description: 'Herb-crusted lamb, mint jelly, roasted carrots', price: 3800, category: 'Main Course', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400', rating: 4.8, isPopular: true },
      { name: 'Mojito', description: 'Fresh mint, lime, rum, soda water', price: 450, category: 'Drinks', image: 'https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=400', rating: 4.7, isPopular: true },
      { name: 'Tiramisu', description: 'Italian classic, mascarpone, espresso, ladyfingers', price: 780, category: 'Dessert', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400', rating: 4.9, isPopular: true },
    ];
    await MenuItem.insertMany(items);
    res.json({ message: 'Seeded successfully', count: items.length });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Connect DB then start server
const startServer = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/restaurant_db';

  try {
    await mongoose.connect(uri);
    console.log('✅ MongoDB Connected');
    console.log(`   Database: ${mongoose.connection.name}`);
  } catch (err) {
    console.error('❌ MongoDB Error:', err.message);
    console.error('   Check MONGODB_URI in backend/.env');
    process.exit(1);
  }

  const server = app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`❌ Port ${PORT} is already in use.`);
      console.error('   Stop the other backend process, or set a different PORT in .env');
      process.exit(1);
    }
    console.error('❌ Server error:', err.message);
    process.exit(1);
  });
};

startServer();
