const mongoose = require('mongoose');

let memoryServer = null;

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (mongoUri && mongoUri.trim() !== '') {
      console.log('Connecting to provided MONGODB_URI...');
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 4000,
      });
      console.log('MongoDB Connected successfully to:', mongoUri);
      return;
    }

    // If no MONGODB_URI is provided, start MongoMemoryServer directly for instant and reliable startup
    console.log('Starting internal in-memory MongoDB database...');
    const { MongoMemoryServer } = require('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    const inMemoryUri = memoryServer.getUri();
    await mongoose.connect(inMemoryUri);
    console.log('MongoDB in-memory database connected successfully:', inMemoryUri);
  } catch (error) {
    console.error('Database connection error:', error.message);
  }
};

module.exports = connectDB;
