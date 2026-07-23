const express = require('express');
const path = require('path');
const app = require('./app');

// Serve all static files inside public/ (CSS, JS, components, HTML)
app.use(express.static(path.join(__dirname, 'public')));

// Explicit route for the landing page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Export app for Vercel's serverless runtime
module.exports = app;

// Only listen locally during development
if (process.env.NODE_ENV !== 'production') {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`✅ VFU Library server running at http://localhost:${PORT}`);
  });
}