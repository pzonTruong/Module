import app from './app.js';

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚗 Morent Car Rental API Server running on port ${PORT}`);
});
