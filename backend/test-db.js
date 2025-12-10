import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;

console.log('=== Testing MongoDB Atlas Connection ===\n');
console.log('Connection String (masked):');
console.log(uri.replace(/(:)([^@]+)(@)/, '$1****$3'));
console.log('\nAttempting connection...\n');

mongoose
    .connect(uri, {
        serverSelectionTimeoutMS: 5000,
    })
    .then(() => {
        console.log('✅✅✅ SUCCESS! Connected to MongoDB Atlas ✅✅✅');
        console.log('Database:', mongoose.connection.db.databaseName);
        console.log('Host:', mongoose.connection.host);
        process.exit(0);
    })
    .catch((error) => {
        console.error('\n❌❌❌ CONNECTION FAILED ❌❌❌');
        console.error('\nError Type:', error.name);
        console.error('Error Message:', error.message);

        if (error.message.includes('Authentication failed')) {
            console.log('\n🔐 Authentication Issue:');
            console.log('   - Check username: somashekarmsoma1_db_user');
            console.log('   - Verify password is correct');
            console.log('   - Password special chars must be URL encoded (@=%40)');
        } else if (error.message.includes('Could not connect')) {
            console.log('\n🌐 Network/IP Issue:');
            console.log('   - Go to Atlas → Network Access');
            console.log('   - Add IP: 0.0.0.0/0 (Allow from anywhere)');
            console.log('   - Wait 1-2 minutes for changes to apply');
        } else if (error.message.includes('Invalid connection string')) {
            console.log('\n📝 Format Issue:');
            console.log('   - Check connection string format');
            console.log('   - Should be: mongodb+srv://user:pass@host/database?options');
        }

        process.exit(1);
    });
