import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;

console.log('🔍 Final MongoDB Atlas Connection Test\n');
console.log('Testing connection with 30 second timeout...\n');

const options = {
    serverSelectionTimeoutMS: 30000,
    socketTimeoutMS: 30000,
    family: 4 // Force IPv4
};

mongoose.connect(uri, options)
    .then(() => {
        console.log('\n✅✅✅ SUCCESS! MongoDB Connected! ✅✅✅\n');
        console.log('Database:', mongoose.connection.db.databaseName);
        console.log('Host:', mongoose.connection.host);
        console.log('\n🎉 You can now start your backend server!\n');
        process.exit(0);
    })
    .catch((error) => {
        console.error('\n❌ Connection Failed\n');
        console.error('Error Name:', error.name);
        console.error('Error Message:', error.message);
        console.error('\n' + '='.repeat(60));
        console.error('TROUBLESHOOTING GUIDE:');
        console.error('='.repeat(60));

        console.error('\n1️⃣  CHECK NETWORK ACCESS IN MONGODB ATLAS:');
        console.error('   → Go to: https://cloud.mongodb.com');
        console.error('   → Click "Network Access" (left sidebar)');
        console.error('   → Should see: 0.0.0.0/0 with status "Active"');
        console.error('   → If not present, click "Add IP Address"');
        console.error('   → Select "Allow Access from Anywhere"');
        console.error('   → Click "Confirm" and WAIT 3-5 MINUTES');

        console.error('\n2️⃣  VERIFY DATABASE USER:');
        console.error('   → Click "Database Access" (left sidebar)');
        console.error('   → Find user: somashekarmsoma1_db_user');
        console.error('   → Should have "Read and write to any database"');
        console.error('   → Try resetting the password');

        console.error('\n3️⃣  CHECK CLUSTER STATUS:');
        console.error('   → On Database Deployments page');
        console.error('   → Make sure cluster is NOT paused');
        console.error('   → Should show "Running" status');

        console.error('\n4️⃣  ALTERNATIVE: Use Local MongoDB');
        console.error('   → Install MongoDB locally');
        console.error('   → Or use Docker: docker run -d -p 27017:27017 mongo');
        console.error('   → Update .env: MONGODB_URI=mongodb://localhost:27017/edu-pulse');

        console.error('\n' + '='.repeat(60));
        console.error('\nFull error details:');
        console.error(error);
        process.exit(1);
    });
