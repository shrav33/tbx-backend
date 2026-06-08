const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const quotesRouter = require('./routes/quotes');
const adminRouter = require('./routes/admin');

app.use('/api/quotes', quotesRouter);
app.use('/api/admin', adminRouter);

// Health Check
app.get('/', (req, res) => {
  res.json({ message: 'Corporate Gifting API is running 🎁' });
});

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected successfully');
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection failed:', err.message);
    process.exit(1);
  });
