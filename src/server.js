require('dotenv').config();
const http = require('http');
const app = require('./app');
const { connectToDatabase } = require('./config/database');

const PORT = process.env.PORT || 4000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/blog';

async function startServer() {
  try {
    await connectToDatabase(MONGODB_URI);

    http.createServer(app).listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
