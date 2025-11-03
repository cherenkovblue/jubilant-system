const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const session = require('express-session');
const passport = require('passport');
const postRoutes = require('./routes/postRoutes');
const authRoutes = require('./routes/authRoutes');
const { initializeAuth } = require('./config/auth');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

initializeAuth();

const allowedOrigins =
  typeof process.env.CLIENT_ORIGIN === 'string'
    ? process.env.CLIENT_ORIGIN.split(',').map((origin) => origin.trim()).filter(Boolean)
    : [];

app.use(
  cors({
    origin: allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true
  })
);
app.use(express.json());
app.use(morgan('dev'));

const sessionSecret = process.env.SESSION_SECRET || 'change-me';

if (!process.env.SESSION_SECRET) {
  console.warn('SESSION_SECRET is not set; using fallback value. Set SESSION_SECRET for production.');
}

app.use(
  session({
    secret: sessionSecret,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production'
    }
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/auth', authRoutes);
app.use('/api/posts', postRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
