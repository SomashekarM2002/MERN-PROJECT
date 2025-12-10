import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Health check route
app.get('/api/health', (req, res) => {
    res.json({ status: 'OK', message: 'EDU-PULSE API is running' });
});

// MongoDB connection
const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

console.log('🚀 Starting EDU-PULSE Backend...\n');
console.log('Port:', PORT);
console.log('MongoDB URI configured:', !!MONGODB_URI);
console.log('Connecting to MongoDB...\n');

mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB Atlas');
        console.log('Database:', mongoose.connection.db.databaseName);

        app.listen(PORT, () => {
            console.log(`\n🚀 Server running on port ${PORT}`);
            console.log(`📍 API URL: http://localhost:${PORT}/api`);
            console.log(`\n✅ Backend is ready! You can now start the frontend.\n`);
        });
    })
    .catch((error) => {
        console.error('❌ MongoDB connection error:');
        console.error('Error:', error.message);
        console.error('\nPlease check:');
        console.error('1. MongoDB Atlas Network Access (IP whitelist)');
        console.error('2. Database user credentials');
        console.error('3. Internet connection');
        process.exit(1);
    });

export default app;
