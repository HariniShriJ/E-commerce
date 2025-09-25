const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const auth = require('../middleware/auth');

// public - list products with optional q query
router.get('/', async (req, res) => {
  try {
    const q = req.query.q || '';
    const filter = q ? { $or: [ { title: { $regex: q, $options: 'i' } }, { description: { $regex: q, $options: 'i' } } ] } : {};
    const products = await Product.find(filter).limit(200);
    res.json(products);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const p = await Product.findById(req.params.id);
    if(!p) return res.status(404).json({ message: 'Not found' });
    res.json(p);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});

// protected - create product
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, price, rating, image } = req.body;
    const p = new Product({ title, description, price, rating, image });
    await p.save();
    res.json(p);
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});

// protected - delete product
router.delete('/:id', auth, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    console.error(err); res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
