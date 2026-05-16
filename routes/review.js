const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/expressError.js");
const review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { isLoggedIn } = require("../middleware.js");
const { createReview } = require("../controllers/reviews.js");
const reviewController = require("../controllers/reviews.js");



//Reviews post route
router.post("/", isLoggedIn, wrapAsync(reviewController.createReview));

// Delete review router
router.delete("/:reviewId", isLoggedIn, wrapAsync(reviewController.deleteReview));


module.exports = router;