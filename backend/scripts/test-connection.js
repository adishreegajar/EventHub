import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load .env from backend directory
dotenv.config({ path: join(__dirname, '..', '.env') });

console.log('MongoDB URI:', process.env.MONGODB_URI);

const testConnection = async () => {
    try {
        console.log('Attempting to connect to MongoDB...');
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('✅ MongoDB Connected Successfully!');
        console.log('Connection host:', mongoose.connection.host);
        console.log('Database name:', mongoose.connection.name);

        // List all databases
        const admin = mongoose.connection.db.admin();
        const { databases } = await admin.listDatabases();
        console.log('\nAvailable databases:');
        databases.forEach(db => {
            console.log(`  - ${db.name}`);
        });

        await mongoose.connection.close();
        console.log('\n✅ Connection test completed successfully!');
        process.exit(0);
    } catch (error) {
        console.error('❌ MongoDB Connection Error:', error.message);
        console.error('\nTroubleshooting:');
        console.error('1. Make sure MongoDB is running: net start MongoDB');
        console.error('2. Or start MongoDB manually: mongod --dbpath C:\\data\\db');
        console.error('3. Or use MongoDB Compass to start MongoDB');
        process.exit(1);
    }
};

testConnection();
