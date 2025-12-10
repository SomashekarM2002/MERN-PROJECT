import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const envPath = path.join(__dirname, '.env');

console.log('📄 Reading .env file...\n');

try {
    const content = fs.readFileSync(envPath, 'utf-8');
    const lines = content.split('\n');

    console.log('=== .env File Content ===\n');

    lines.forEach((line, index) => {
        if (line.trim()) {
            // Mask the password in MONGODB_URI
            if (line.includes('MONGODB_URI')) {
                const masked = line.replace(/(:)([^@]+)(@)/, '$1****$3');
                console.log(`Line ${index + 1}: ${masked}`);
            } else if (line.includes('JWT_SECRET')) {
                console.log(`Line ${index + 1}: JWT_SECRET=****`);
            } else {
                console.log(`Line ${index + 1}: ${line}`);
            }
        }
    });

    console.log('\n=== Analysis ===');

    const mongoLine = lines.find(l => l.includes('MONGODB_URI'));
    if (mongoLine) {
        const uri = mongoLine.split('=')[1];
        console.log('\n✓ MONGODB_URI found');
        console.log('  Length:', uri?.length, 'characters');
        console.log('  Starts with mongodb+srv://:', uri?.startsWith('mongodb+srv://'));
        console.log('  Contains cluster0.lem1etv.mongodb.net:', uri?.includes('cluster0.lem1etv.mongodb.net'));
        console.log('  Contains /edu-pulse:', uri?.includes('/edu-pulse'));
        console.log('  Contains ?retryWrites:', uri?.includes('?retryWrites'));
        console.log('  Has spaces:', uri?.includes(' '));
        console.log('  Has line breaks:', uri?.includes('\r') || uri?.includes('\n'));

        // Check password encoding
        const passwordMatch = uri.match(/:([^@]+)@/);
        if (passwordMatch) {
            const password = passwordMatch[1];
            console.log('  Password length:', password.length);
            console.log('  Password has @ symbol (should be %40):', password.includes('@'));
            console.log('  Password has %40 (correct encoding):', password.includes('%40'));
        }

        console.log('\n📝 Expected format:');
        console.log('mongodb+srv://somashekarmsoma1_db_user:Soma%402002@cluster0.lem1etv.mongodb.net/edu-pulse?retryWrites=true&w=majority');

        console.log('\n🔒 Your format (masked):');
        console.log(uri.replace(/(:)([^@]+)(@)/, '$1****$3'));
    } else {
        console.log('❌ MONGODB_URI not found in .env file!');
    }

} catch (error) {
    console.error('❌ Error reading .env file:', error.message);
}
