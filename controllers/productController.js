const Product = require('../models/productUser');

// Controller - biznes logika
const ProductController = {
  
  // 1. Yangi mahsulot yaratish
  createProduct: async (req, res) => {
    try {
      const product = new Product({
        name: req.body.name,
        price: req.body.price,
        category: req.body.category,
        inStock: req.body.inStock
      });

      const savedProduct = await product.save();
      
      res.status(201).json({
        message: 'Product created successfully',
        data: savedProduct
      });
    } catch (error) {
      // Validatsiya xatolari
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          message: 'Validatsiya xatosi',
          errors: error.errors
        });
      }
      res.status(500).json({
        message: 'Server xatosi',
        error: error.message
      });
    }
  },

  // 2. Barcha mahsulotlarni olish
  getAllProducts: async (req, res) => {
    try {
      const products = await Product.find();
      res.status(200).json({
        count: products.length,
        data: products
      });
    } catch (error) {
      res.status(500).json({
        message: 'Server xatosi',
        error: error.message
      });
    }
  },

  // 3. ID bo'yicha bitta mahsulotni olish
  getProductById: async (req, res) => {
    try {
      const product = await Product.findById(req.params.id);
      
      if (!product) {
        return res.status(404).json({
          message: 'Mahsulot topilmadi'
        });
      }

      res.status(200).json({
        data: product
      });
    } catch (error) {
      // Noto'g'ri ID format
      if (error.name === 'CastError') {
        return res.status(400).json({
          message: 'Notogori ID format'
        });
      }
      res.status(500).json({
        message: 'Server xatosi',
        error: error.message
      });
    }
  },

  // 4. Mahsulotni yangilash
  updateProduct: async (req, res) => {
    try {
      const product = await Product.findByIdAndUpdate(
        req.params.id,
        {
          name: req.body.name,
          price: req.body.price,
          category: req.body.category,
          inStock: req.body.inStock
        },
        { 
          new: true, // Yangilangan ma'lumotni qaytarish
          runValidators: true // Validatsiyani ishga tushirish
        }
      );

      if (!product) {
        return res.status(404).json({
          message: 'Mahsulot topilmadi'
        });
      }

      res.status(200).json({
        message: 'Mahsulot yangilandi',
        data: product
      });
    } catch (error) {
      if (error.name === 'ValidationError') {
        return res.status(400).json({
          message: 'Validatsiya xatosi',
          errors: error.errors
        });
      }
      if (error.name === 'CastError') {
        return res.status(400).json({
          message: 'Notogori ID format'
        });
      }
      res.status(500).json({
        message: 'Server xatosi',
        error: error.message
      });
    }
  },

  // 5. Mahsulotni o'chirish
  deleteProduct: async (req, res) => {
    try {
      const product = await Product.findByIdAndDelete(req.params.id);

      if (!product) {
        return res.status(404).json({
          message: 'Mahsulot topilmadi'
        });
      }

      res.status(200).json({
        message: 'Mahsulot ochirildi',
        data: product
      });
    } catch (error) {
      if (error.name === 'CastError') {
        return res.status(400).json({
          message: 'Notogori ID format'
        });
      }
      res.status(500).json({
        message: 'Server xatosi',
        error: error.message
      });
    }
  }

};

module.exports = ProductController;