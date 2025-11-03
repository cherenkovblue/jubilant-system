const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const postRoutes = require('./routes/postRoutes');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/posts', postRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
