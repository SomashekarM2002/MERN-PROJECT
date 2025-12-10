import dotenv from 'dotenv';
import fs from 'fs';

dotenv.config();

console.log('=== .env File Validator ===\n');

// Read the .env file directly
const envContent = fs.readFileSync('.env', 'utf-8');
const lines = envContent.split('\n');

console.log('📄 Your .env file has', lines.length, 'lines\n');

lines.forEach((line, i) => {
    if (line.includes('MONGODB_URI')) {
        console.log(`Line ${i + 1}: MONGODB_URI found`);
        console.log('Length:', line.length, 'characters');
        console.log('First 20 chars:', JSON.stringify(line.substring(0, 20)));
        console.log('Last 20 chars:', JSON.stringify(line.substring(line.length - 20)));

        // Check for issues
        if (line.includes(' ')) {
            console.log('⚠️  WARNING: Contains spaces');
        }
        if (!line.includes('mongodb+srv://')) {
            console.log('❌ ERROR: Does not contain "mongodb+srv://"');
        }
        if (line.includes('\r')) {
            console.log('⚠️  WARNING: Contains carriage return');
        }
    }
});

const uri = process.env.MONGODB_URI;
console.log('\n📋 Parsed MONGODB_URI from environment:');
console.log('Value exists:', !!uri);
if (uri) {
    console.log('Length:', uri.length);
    console.log('Starts correctly:', uri.startsWith('mongodb+srv://'));
    console.log('First 30 chars:', uri.substring(0, 30));
}

console.log('\n✅ What it SHOULD look like:');
console.log('MONGODB_URI=mongodb+srv://somashekarmsoma1_db_user:Soma%402002@cluster0.XXXXX.mongodb.net/edu-pulse?retryWrites=true&w=majority');
