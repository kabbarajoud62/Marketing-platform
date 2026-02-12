const gift = require('../models/gift');
const ErrorHandler = require('../utils/errorHandler');

exports.creategift = async (req, res, next) => {
    try {
        const payload = req.body;
        payload.owner = req.user.id; // assuming auth middleware sets req.user
        const gift = await gift.create(payload);
        res.status(201).json({ success: true, gift });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

exports.getgift = async (req, res, next) => {
    try {
        const gift = await gift.findById(req.params.id).populate('owner', 'name email');
        if (!gift) return next(new ErrorHandler('gift not found', 404));
        res.json({ success: true, gift });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

exports.listgifts = async (req, res, next) => {
    try {
        const gifts = await gift.find({}).sort({ createdAt: -1 });
        res.json({ success: true, gifts });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

// List a gift for sale (admin or owner)
exports.listForSale = async (req, res, next) => {
    try {
        const gift = await gift.findById(req.params.id);
        if (!gift) return next(new ErrorHandler('gift not found', 404));
        // permission check
        if (gift.owner.toString() !== req.user.id && req.user.role !== 'admin') return next(new ErrorHandler('Not authorized', 403));
        gift.status = 'available';
        gift.price = req.body.price || gift.price;
        await gift.save();
        res.json({ success: true, gift });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

// Buy gift placeholder — assumes payment handled client-side
exports.buygift = async (req, res, next) => {
    try {
        const gift = await gift.findById(req.params.id);
        if (!gift) return next(new ErrorHandler('gift not found', 404));
        if (gift.status !== 'available') return next(new ErrorHandler('gift not available', 400));
        gift.owner = req.user.id;
        gift.status = 'sold';
        await gift.save();
        res.json({ success: true, gift });
    } catch (err) {
        next(new ErrorHandler(err.message, 500));
    }
}

// module.exports handled by exports above
