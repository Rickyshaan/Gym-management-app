const express = require('express');
const session = require('express-session');
const bodyParser = require('body-parser');
const app = express();
const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const trainerRoutes = require('./routes/trainer');
const equipmentRoutes = require('./routes/equipment');
const paymentRoutes = require('./routes/payment');
const supplementRoutes = require('./routes/supplement');

app.use(express.static('public'));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(session({ secret: 'gym_secret_key', resave: false, saveUninitialized: true }));

app.use('/auth', authRoutes);
app.use('/user', userRoutes);
app.use('/trainer', trainerRoutes);
app.use('/equipment', equipmentRoutes);
app.use('/payment', paymentRoutes);
app.use('/supplement', supplementRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));