const mongoose = require('mongoose');

const quoteRequestSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
    },
    companyName: {
      type: String,
      required: [true, 'Company name is required'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
    },
    selectedGift: {
      type: String,
      required: [true, 'Please select a gift category'],
      enum: [
        'Employee Onboarding Kits',
        'Festive & Seasonal Hampers',
        'Executive Gifts',
        'Premium Leather Collection',
        'Branded Merchandise',
        'Custom Corporate Gift Boxes',
      ],
    },
    quantity: {
      type: Number,
      required: [true, 'Quantity is required'],
      min: [1, 'Quantity must be at least 1'],
    },
    additionalRequirements: {
      type: String,
      trim: true,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('QuoteRequest', quoteRequestSchema);
