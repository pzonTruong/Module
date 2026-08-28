const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let mongoMemoryServer = null;

const connectDB = async () => {
  try {
    const dbURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/teacher_management';
    console.log(`Connecting to MongoDB at ${dbURI}...`);
    await mongoose.connect(dbURI, {
      serverSelectionTimeoutMS: 2000
    });
    console.log('MongoDB Connected to local service.');
  } catch (err) {
    console.log('Local MongoDB not available. Starting MongoMemoryServer fallback...');
    try {
      mongoMemoryServer = await MongoMemoryServer.create();
      const memoryURI = mongoMemoryServer.getUri();
      await mongoose.connect(memoryURI);
      console.log(`MongoDB Connected using Memory Server at: ${memoryURI}`);
    } catch (memErr) {
      console.error('Failed to start Mongo Memory Server:', memErr.message);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
