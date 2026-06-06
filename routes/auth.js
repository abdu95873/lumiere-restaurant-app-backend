import express from 'express';

const router = express.Router();

// Simple admin auth placeholder
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  // In production, use proper auth with hashed passwords
  if (email === 'admin@restaurant.com' && password === 'admin123') {
    res.json({ success: true, token: 'demo-token', message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

export default router;
