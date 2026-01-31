const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();

// Middleware
app.use(express.json()); // JSON ma'lumotlarni qabul qilish uchun

// MongoDB ga ulanish
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/products_db';

mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ MongoDB ga muvaffaqiyatli ulandi!');
  })
  .catch((error) => {
    console.error('❌ MongoDB ga ulanishda xatolik:', error.message);
  });

// Routes
const productRoutes = require('./routes/productRoutes');
app.use('/api', productRoutes);

// Asosiy route
app.get('/', (req, res) => {
  res.json({
    message: 'Products CRUD API ishga tushdi!',
    endpoints: {
      'POST /api/products': 'Yangi mahsulot qo\'shish',
      'GET /api/products': 'Barcha mahsulotlarni olish',
      'GET /api/products/:id': 'Bitta mahsulotni olish',
      'PUT /api/products/:id': 'Mahsulotni yangilash',
      'DELETE /api/products/:id': 'Mahsulotni o\'chirish'
    }
  });
});

// 404 - Route topilmadi
app.use((req, res) => {
  res.status(404).json({
    message: 'Route topilmadi'
  });
});

// Server ishga tushirish
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server is runnig on port 3000`);
  console.log(`📍 http://localhost:${PORT}`);
});
    

