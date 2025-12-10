import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;

console.log('🔍 MongoDB Atlas Connection Diagnostic\n');
console.log('URI Format Check:');
console.log('  ✓ Starts with mongodb+srv:', uri.startsWith('mongodb+srv://'));
console.log('  ✓ Contains cluster:', uri.includes('cluster0.lem1etv.mongodb.net'));
console.log('  ✓ Contains /edu-pulse:', uri.includes('/edu-pulse'));
console.log('  ✓ Contains retryWrites:', uri.includes('retryWrites=true'));

console.log('\n⏳ Attempting connection (timeout: 15 seconds)...\n');

mongoose.connect(uri, {
    serverSelectionTimeoutMS: 15000,
    socketTimeoutMS: 15000,
})
    .then(() => {
        console.log('✅✅✅ SUCCESS! Connected to MongoDB Atlas! ✅✅✅');
        console.log('\nConnection Details:');
        console.log('  Database:', mongoose.connection.db.databaseName);
        console.log('  Host:', mongoose.connection.host);
        console.log('\n🎉 Your backend is ready!\n');
        process.exit(0);
    })
    .catch((error) => {
        console.error('❌ Connection Failed!\n');
        console.error('Error Type:', error.name);
        console.error('Error Message:', error.message);

        // Specific error handling
        if (error.message.includes('ENOTFOUND') || error.message.includes('getaddrinfo')) {
            console.log('\n🌐 DNS/Network Issue:');
            console.log('  → Check your internet connection');
            console.log('  → Verify cluster hostname: cluster0.lem1etv.mongodb.net');
        }
        else if (error.message.includes('authentication') || error.message.includes('credentials')) {
            console.log('\n🔐 Authentication Issue:');
            console.log('  → Username: somashekarmsoma1_db_user');
            console.log('  → Password might be incorrect');
            console.log('  → Try resetting password in Atlas: Database Access → Edit User');
        }
        else if (error.message.includes('IP') || error.message.includes('not in allowed list')) {
            console.log('\n🚫 IP Whitelist Issue (MOST COMMON):');
            console.log('  → Go to MongoDB Atlas');
            console.log('  → Network Access → IP Access List');
            console.log('  → Click "Add IP Address"');
            console.log('  → Select "Allow Access from Anywhere" (0.0.0.0/0)');
            console.log('  → Click "Confirm"');
            console.log('  → WAIT 2-3 minutes for changes to apply');
        }
        else if (error.message.includes('MongoServerSelectionError')) {
            console.log('\n⚠️  Server Selection Timeout:');
            console.log('  This usually means:');
            console.log('  1. IP is not whitelisted (check Network Access in Atlas)');
            console.log('  2. Database cluster is paused/stopped');
            console.log('  3. Network connectivity issue');
        }

        console.log('\n📋 Full Error Details:');
        console.log(error);

        process.exit(1);
    });
