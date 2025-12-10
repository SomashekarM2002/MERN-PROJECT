import dotenv from 'dotenv';

dotenv.config();

console.log('=== MongoDB Connection Diagnostics ===\n');

const uri = process.env.MONGODB_URI;

if (!uri) {
    console.log('❌ ERROR: MONGODB_URI not found in .env file');
    process.exit(1);
}

console.log('📋 Connection String Analysis:');
console.log('Length:', uri.length, 'characters');
console.log('Starts with mongodb+srv:', uri.startsWith('mongodb+srv://'));
console.log('Contains username:', uri.includes('somashekarmsoma1_db_user'));
console.log('Contains @:', uri.includes('@'));
console.log('Contains /edu-pulse:', uri.includes('/edu-pulse'));
console.log('Contains ?retryWrites:', uri.includes('?retryWrites'));

// Check for common issues
const issues = [];

if (!uri.startsWith('mongodb+srv://')) {
    issues.push('⚠️  Should start with: mongodb+srv://');
}

if (uri.includes('<password>')) {
    issues.push('⚠️  Still contains placeholder <password> - replace with actual password');
}

if (uri.includes(' ')) {
    issues.push('⚠️  Contains spaces - remove all spaces');
}

if (!uri.includes('/edu-pulse?')) {
    issues.push('⚠️  Missing /edu-pulse before the ? - should end with: /edu-pulse?retryWrites=true&w=majority');
}

if (uri.includes('\n') || uri.includes('\r')) {
    issues.push('⚠️  Contains line breaks - should be one continuous line');
}

console.log('\n🔍 Issues Found:');
if (issues.length === 0) {
    console.log('✅ No obvious formatting issues detected');
    console.log('\n💡 The issue might be:');
    console.log('   1. Incorrect password');
    console.log('   2. IP not whitelisted (check Atlas Network Access)');
    console.log('   3. Database user not created properly');
} else {
    issues.forEach(issue => console.log(issue));
}

console.log('\n📝 Expected format:');
console.log('mongodb+srv://somashekarmsoma1_db_user:PASSWORD@cluster0.xxxxx.mongodb.net/edu-pulse?retryWrites=true&w=majority');
console.log('\n🔒 Your format (password masked):');
console.log(uri.replace(/(:)([^@]+)(@)/, '$1****$3'));
