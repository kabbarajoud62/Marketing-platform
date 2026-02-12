const giftt = require("../../models/giftt")
const Review = require("../../models/Review")
const Order = require("../../models/Order")
const Whislist = require("../../models/WishList")

module.exports = async(product,user,type) =>{
    let hasOngiftt = null
    let hasBought = null
    let hasOnWishlist = null
    let hasReviewed = null
    if (user) {
        //giftt bahek aru ko lagi check gareko
        if (type !=='giftts') {
            //has on giftt?
            hasOngiftt = await giftt.findOne({ user: user._id, product: product._id, isDeleted: null })
            if (!hasOngiftt) hasOngiftt = false
        }

        //wishlist bahek aru ko lagi check gareko
        if (type !=='wishlists') {
            // has on wishlist?
            hasOnWishlist = await Whislist.findOne({ user: user._id, product: product._id, isDeleted: null })
            if (!hasOnWishlist) hasOnWishlist = false
        }

        if (type==='product') {
            //has bought?
            hasBought = await Order.findOne({ user: user, $or: [{ 'status.currentStatus': 'complete' }, { 'status.currentStatus': 'tobereturned', 'status.currentStatus': 'return' }] })
            hasBought ? hasBought = true : hasBought = false
            
            //has reviewed?
            hasReviewed = await Review.findOne({ user: user, product: product._id }).select('comment star user')
            if (!hasReviewed) hasReviewed = false
        }
    }
    
    return {hasBought,hasOngiftt,hasOnWishlist,hasReviewed}
}