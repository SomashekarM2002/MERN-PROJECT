import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

console.log('🚀 Starting MongoDB connection test...\n');

const MONGODB_URI = process.env.MONGODB_URI;

console.log('Connection string present:', !!MONGODB_URI);
console.log('Connection string preview:', MONGODB_URI?.substring(0, 40) + '...');

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log('\n✅✅✅ SUCCESS! Connected to MongoDB Atlas! ✅✅✅\n');
        console.log('Database Name:', mongoose.connection.db.databaseName);
        console.log('Connection Host:', mongoose.connection.host);
        console.log('\n🎉 Your backend is ready to start!\n');
        process.exit(0);
    })
    .catch((error) => {
        console.error('\n❌ Connection Failed\n');
        console.error('Error:', error.message);
        console.error('\nFull error:', error);
        process.exit(1);
    });
