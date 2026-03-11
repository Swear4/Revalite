process.on('warning', (warning) => {
  if (warning.name === 'DeprecationWarning' && warning.message.includes('punycode')) {
    return;
  }
  console.warn(warning.name, warning.message);
});

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();
const connectDB = require('./config/database');

const videoRoutes = require('./routes/videoRoutes');
const authRoutes = require('./routes/authRoutes');
const formationRoutes = require('./routes/formationRoutes');
const paymentRoutes = require('./routes/paymentRoutes');

connectDB();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      styleSrc: ["'self'", "https://fonts.googleapis.com"],
    },
  },
}));
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/videos', videoRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/formations', formationRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/contact', require('./routes/contact'));
app.use('/api/aperos', require('./routes/aperoRoutes'));

app.get('/api', (req, res) => {
  res.json({ message: 'Nutrition & Manifestation API is working' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});