const mongoose = require('mongoose');

// Product modelini yaratish
const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Mahsulot nomi kiritilishi shart'],
    trim: true
  },
  price: {
    type: Number,
    required: [true, 'Narx kiritilishi shart'],
    min: [0, 'Narx manfiy bo\'lishi mumkin emas']
  },
  category: {
    type: String,
    required: [true, 'Kategoriya kiritilishi shart'],
    trim: true
  },
  inStock: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

// Modelni eksport qilish
module.exports = mongoose.model('Product', productSchema);