const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Load products
let products = require('./data/products.json');

// Endpoint to get all products
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Cart logic (mock only)
let cart = [];

// Add item to cart
app.post('/api/cart', (req, res) => {
  const item = req.body;
  cart.push(item);
  res.status(201).json({ message: 'Item added to cart', cart });
});

// Get cart
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

// Clear cart
app.delete('/api/cart', (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
});

app.listen(PORT, () => {
  console.log(`TechHive backend running at http://localhost:${PORT}`);
});
