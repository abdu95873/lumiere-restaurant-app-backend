import mongoose from 'mongoose';

const menuItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  category: { 
    type: String, 
    enum: ['Starter', 'Main Course', 'Dessert', 'Drinks', 'Special'],
    required: true 
  },
  image: { type: String, default: '' },
  rating: { type: Number, default: 4.5, min: 0, max: 5 },
  isPopular: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: true },
  tags: [String],
}, { timestamps: true });

export const MenuItem = mongoose.model('MenuItem', menuItemSchema);
