const express = require('express');
const router = express.Router();
const QuoteRequest = require('../models/QuoteRequest');

// POST /api/quotes - Submit a new quote request
router.post('/', async (req, res) => {
  try {
    const {
      fullName,
      companyName,
      email,
      phone,
      selectedGift,
      quantity,
      additionalRequirements,
    } = req.body;

    const newQuote = new QuoteRequest({
      fullName,
      companyName,
      email,
      phone,
      selectedGift,
      quantity,
      additionalRequirements,
    });

    const savedQuote = await newQuote.save();

    res.status(201).json({
      success: true,
      message: 'Your quotation request has been submitted successfully! We will get back to you within 24 hours.',
      data: savedQuote,
    });
  } catch (error) {
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map((e) => e.message);
      return res.status(400).json({ success: false, message: messages.join(', ') });
    }
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
});

// GET /api/quotes - Get all quote requests (admin only - verified by auth middleware in admin route)
router.get('/', async (req, res) => {
  try {
    const quotes = await QuoteRequest.find().sort({ createdAt: -1 });
    res.json({ success: true, data: quotes, total: quotes.length });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

// DELETE /api/quotes/:id - Delete a quote request
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await QuoteRequest.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Quote request not found.' });
    }
    res.json({ success: true, message: 'Quote request deleted successfully.' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error.' });
  }
});

module.exports = router;
