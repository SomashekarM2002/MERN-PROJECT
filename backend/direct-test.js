// Direct connection test - bypassing .env
import mongoose from 'mongoose';

// TEMPORARY: Replace with your actual cluster details
const username = 'somashekarmsoma1_db_user';
const password = 'Soma%402002'; // @ encoded as %40
const cluster = 'cluster0.YOUR_CLUSTER_ID.mongodb.net'; // UPDATE THIS!
const database = 'edu-pulse';

const uri = `mongodb+srv://${username}:${password}@${cluster}/${database}?retryWrites=true&w=majority`;

console.log('Testing direct connection...');
console.log('URI Preview:', uri.substring(0, 50) + '...\n');

mongoose.connect(uri, { serverSelectionTimeoutMS: 10000 })
    .then(() => {
        console.log('✅ SUCCESS! MongoDB Connected!');
        console.log('Database:', mongoose.connection.db.databaseName);
        process.exit(0);
    })
    .catch((err) => {
        console.error('❌ FAILED:', err.message);

        if (err.message.includes('MongoServerError')) {
            console.log('\n🔐 This is an AUTHENTICATION error');
            console.log('Solutions:');
            console.log('1. Verify password in Atlas Database Access');
            console.log('2. Try resetting password in Atlas');
            console.log('3. Ensure user has read/write permissions');
        } else if (err.message.includes('ENOTFOUND') || err.message.includes('getaddrinfo')) {
            console.log('\n🌐 This is a NETWORK/DNS error');
            console.log('Solutions:');
            console.log('1. Check your cluster hostname is correct');
            console.log('2. Verify internet connection');
            console.log('3. Update cluster variable in this file');
        } else if (err.message.includes('IP') || err.message.includes('not allowed')) {
            console.log('\n🚫 This is an IP WHITELIST error');
            console.log('Solutions:');
            console.log('1. Go to Atlas → Network Access');
            console.log('2. Click "Add IP Address"');
            console.log('3. Select "Allow Access from Anywhere" (0.0.0.0/0)');
            console.log('4. Wait 1-2 minutes');
        }

        process.exit(1);
    });
