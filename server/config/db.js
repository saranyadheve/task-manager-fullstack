const mongoose = require('mongoose');

const connectDB = async () => {
    // Try primary MONGO_URI first
    if (process.env.MONGO_URI) {
        try {
            const conn = await mongoose.connect(process.env.MONGO_URI);
            console.log(`MongoDB Connected: ${conn.connection.host}`);
            return;
        } catch (error) {
            console.error('Primary MongoDB connection failed:', error.message);
            console.log('Falling back to in-memory MongoDB for development.');
        }
    }

    // Fallback: start an in-memory MongoDB instance
    try {
        const { MongoMemoryServer } = require('mongodb-memory-server');
        const mongod = await MongoMemoryServer.create();
        const uri = mongod.getUri();
        const conn = await mongoose.connect(uri);
        console.log(`MongoDB In-Memory Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error('In-memory MongoDB start failed:', err);
        process.exit(1);
    }
};

module.exports = connectDB;
