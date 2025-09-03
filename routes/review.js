const express = require("express");
const router = express.Router({ mergeParams: true });
const Listing = require("../models/listing.js");
const Review = require("../models/reviews.js");
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const{validateReview,isLoggedin, isReviewAuthor}=require("../middleware.js");



//const { createReview } = require("../controllers/reviews.js");
const reviewController = require('../controllers/reviews.js');


// Reviews route - post Route
router.post("/", isLoggedin,validateReview,
   wrapAsync(reviewController.createReview));

// Delete review route
router.delete("/:reviewId", isLoggedin,
  isReviewAuthor,
  wrapAsync(reviewController.destroyReview));

module.exports = router;