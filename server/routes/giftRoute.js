const express = require('express');
const { creategift, getgift, listgifts, listForSale, buygift } = require('../controllers/giftController');
const { isAuthenticatedUser } = require('../middlewares/user_actions/auth');

const router = express.Router();

router.route('/giftts').get(listgifts);
router.route('/giftt/new').post(isAuthenticatedUser, creategift);
router.route('/giftt/:id').get(getgift);
router.route('/giftt/:id/list').put(isAuthenticatedUser, listForSale);
router.route('/giftt/:id/buy').post(isAuthenticatedUser, buygift);

module.exports = router;
