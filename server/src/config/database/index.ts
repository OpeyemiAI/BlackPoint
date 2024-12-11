import mongoose from 'mongoose';
import config from '..';

// Connect to MongoDB
const connectDB = async (): Promise<void> => {
  const mongodbUri = config.mongodbUri;

  if (!mongodbUri) {
    console.error('MongoDB URI not found in environment variables');
    process.exit(1);
  }

  try {
    await mongoose.connect(mongodbUri);

    console.log('🚀 Connected to MongoDB');
  } catch (error) {
    console.log(error);
    console.error('❌Failed to connect to MongoDB');
    process.exit(1);
  }
};

// Export connected MongoDB connection and instance
export { connectDB, mongoose };
