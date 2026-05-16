const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req, res)=>{
 let listing = await Listing.findById(req.params.id)
 let newReview = new review(req.body.review);
 listing.reviews.push(newReview);
 await newReview.save();
 await listing.save();
 req.flash("success", "New review created")
res.redirect(`listings/${listing._id}`);

} ;