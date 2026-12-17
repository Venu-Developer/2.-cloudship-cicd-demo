const express = require('express');

const app = express();

const PORT = Number(process.env.PORT || 3000);
const APP_VERSION = process.env.APP_VERSION || 'local';

app.use(express.json());

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to CloudShip CI/CD Demo!',
    application: 'CloudShip',
    version: APP_VERSION,
    environment: process.env.NODE_ENV || 'development'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString()
  });
});

app.get('/api/info', (req, res) => {
  res.status(200).json({
    application: 'CloudShip CI/CD Demo',
    version: APP_VERSION,
    platform: process.platform,
    nodeVersion: process.version
  });
});

if (require.main === module) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`CloudShip app running on port ${PORT}`);
    console.log(`Application version: ${APP_VERSION}`);
  });
}

module.exports = app;
