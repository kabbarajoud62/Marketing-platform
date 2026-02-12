const mongoose = require('mongoose');

const connectDatabase = async () => {
    const MONGO_URI = process.env.MONGO_URI;

    if (!MONGO_URI) {
        console.error('MONGO_URI is not set. Check server/config/.config.env or environment variables.');
        return;
    }

    // Log a masked version of the URI for debugging (don't print secrets in prod logs)
    try {
        const masked = MONGO_URI.replace(/(:\/\/)([^@]+@)?/, (m, p1, p2) => p1 + (p2 ? '***@' : ''));
        console.log('Connecting to MongoDB at', masked);

        await mongoose.connect(MONGO_URI);
        console.log('Mongoose Connected');
    } catch (err) {
        console.error('Mongoose connection error:', err && err.message ? err.message : err);
    }
}

module.exports = connectDatabase;