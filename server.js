// Local development entry point.
// On Vercel the app is served through /api/index.js as a serverless function,
// while static files are served natively.
const app = require("./app");

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`✅ VFU Library server running at http://localhost:${PORT}`);
});
