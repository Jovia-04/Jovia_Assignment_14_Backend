const express = require('express');
const router = express.Router();
const Portfolio = require('../models/Portfolio');

// ✅ GET all portfolio data
router.get('/', async (req, res) => {
  try {
    const portfolioData = await Portfolio.find();
    res.json(portfolioData);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ GET portfolio by ID (optional, for single view)
router.get('/:id', async (req, res) => {
  try {
    const portfolio = await Portfolio.findById(req.params.id);
    if (!portfolio) return res.status(404).json({ message: 'Portfolio not found' });
    res.json(portfolio);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ POST new portfolio data
router.post('/', async (req, res) => {
  try {
    const newPortfolio = new Portfolio(req.body);
    await newPortfolio.save();
    res.status(201).json(newPortfolio);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
