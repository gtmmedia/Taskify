#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Taskify...\n');

// Create .env file if it doesn't exist
const envPath = path.join(__dirname, '.env');
const envExamplePath = path.join(__dirname, '.env.example');

if (!fs.existsSync(envPath)) {
    const envContent = `# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/taskify

# JWT Configuration
JWT_SECRET=${generateRandomString(64)}

# Frontend Configuration
FRONTEND_URL=http://localhost:3000

# Security Configuration
BCRYPT_ROUNDS=12
`;

    fs.writeFileSync(envPath, envContent);
    console.log('✅ Created .env file with default configuration');
} else {
    console.log('ℹ️  .env file already exists');
}

// Create .env.example file
const envExampleContent = `# Server Configuration
PORT=3000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb://localhost:27017/taskify

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Frontend Configuration
FRONTEND_URL=http://localhost:3000

# Security Configuration
BCRYPT_ROUNDS=12
`;

fs.writeFileSync(envExamplePath, envExampleContent);
console.log('✅ Created .env.example file');

console.log('\n🎉 Setup complete!');
console.log('\nNext steps:');
console.log('1. Make sure MongoDB is running');
console.log('2. Run: npm start');
console.log('3. Open: http://localhost:3000');
console.log('\nHappy task managing! 📝');

function generateRandomString(length) {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
}
