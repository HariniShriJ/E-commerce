const mongoose = require('mongoose');
const Product = require('../models/Product');
const dotenv = require('dotenv');
dotenv.config();

const products = [
  { title: 'Wireless Headphones', price:79.99, rating:4.6, image:'https://picsum.photos/seed/headphone/400/300', description:'Comfortable wireless headphones with long battery life.' },
  { title: 'Smart Watch', price:129.99, rating:4.3, image:'https://picsum.photos/seed/watch/400/300', description:'Track fitness, heart-rate and notifications on the go.' },
  { title: 'Laptop Backpack', price:49.99, rating:4.1, image:'https://picsum.photos/seed/backpack/400/300', description:'Water-resistant backpack with padded laptop sleeve.' },
  { title: 'Bluetooth Speaker', price:39.99, rating:4.2, image:'https://picsum.photos/seed/speaker/400/300', description:'Portable speaker with rich bass and 12hr playtime.' },
  { title: 'Gaming Mouse', price:29.99, rating:4.4, image:'https://picsum.photos/seed/mouse/400/300', description:'Ergonomic gaming mouse with customizable DPI.' }
];

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/ecommerce_demo', {
  useNewUrlParser: true, useUnifiedTopology: true
}).then(async ()=>{
  console.log('Connected to MongoDB, seeding...');
  await Product.deleteMany({});
  await Product.insertMany(products);
  console.log('Seed completed.');
  process.exit(0);
}).catch(err=>{ console.error(err); process.exit(1); });
