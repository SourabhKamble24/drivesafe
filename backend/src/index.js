require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const driverRoutes = require('./routes/drivers');
const rideRoutes = require('./routes/rides');
const matchingRoutes = require('./routes/matching');
const paymentRoutes = require('./routes/payments');
const sosRoutes = require('./routes/sos');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(morgan('dev'));
app.use(express.json());

// Routes
app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/drivers', driverRoutes);
app.use('/rides', rideRoutes);
app.use('/matching', matchingRoutes);
app.use('/payments', paymentRoutes);
app.use('/sos', sosRoutes);

// Root Route
app.get('/', (req, res) => {
  res.status(200).send('<h1>Welcome to SafeRide API</h1><p>The backend is running successfully. Try navigating to <a href="/health">/health</a></p>');
});

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'SafeRide API is running' });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
