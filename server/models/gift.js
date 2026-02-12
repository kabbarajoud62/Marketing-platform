const mongoose = require('mongoose');

const giftSchema = new mongoose.Schema({
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    vin: { type: String, required: true, trim: true, unique: true },
    make: { type: String, required: true },
    model: { type: String, required: true },
    year: { type: Number, required: true },
    mileage: { type: Number, default: 0 },
    location: {
        city: String,
        state: String,
        country: String
    },
    price: {
        amount: { type: Number, required: true },
        currency: { type: String, default: 'USD' }
    },
    status: { type: String, enum: ['available', 'reserved', 'sold'], default: 'available' },
    images: [String],
    metadataUrl: String,
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('gift', giftSchema);
