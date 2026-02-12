// Intercept very large stdout writes to catch noisy/obfuscated modules that flood the terminal.
// This helps debug startup-time console flooding by saving the output and a stack trace.
const fs = require('fs');
const path = require('path');
const originalConsoleLog = console.log.bind(console);
const MAX_WRITE = 2000; // bytes

// Keep console.log working as usual
console.log = function (...args) {
    return originalConsoleLog(...args);
};

const app = require('./app');
const connectDatabase = require('./config/database');
const cloudinary = require('cloudinary');
const PORT = process.env.PORT || 4000;

// UncaughtException Error
process.on('uncaughtException', (err) => {
    console.log(`Error: ${err.message}`);
    process.exit(1);
});

connectDatabase();

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
});

const server = app.listen(PORT, () => {
    console.log(`Server running`)
});

// Unhandled Promise Rejection
process.on('unhandledRejection', (err) => {
    console.log(`Error: ${err.message}`);
    // server.close(() => {
    //     process.exit(1);
    // });
});
