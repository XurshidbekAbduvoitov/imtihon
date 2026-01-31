const express = require('express');
const router = express.Router();
const ProductController = require('../controllers/productController');

// Routes - faqat yo'nalishlarni belgilaydi, biznes logika controller'da

// 1. POST - Yangi mahsulot qo'shish
router.post('/products', ProductController.createProduct);

// 2. GET - Barcha mahsulotlarni olish
router.get('/products', ProductController.getAllProducts);

// 3. GET - ID bo'yicha bitta mahsulotni olish
router.get('/products/:id', ProductController.getProductById);

// 4. PUT - Mahsulotni yangilash
router.put('/products/:id', ProductController.updateProduct);

// 5. DELETE - Mahsulotni o'chirish
router.delete('/products/:id', ProductController.deleteProduct);

module.exports = router;