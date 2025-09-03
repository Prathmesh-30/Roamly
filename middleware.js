const Listing=require("./models/listing");
const ExpressError = require("./utils/ExpressError.js");
const { listingSchema ,reviewsSchema} = require("./prathm.js");
//const Review = require('./models/review.js'); 



module.exports.isLoggedin = (req, res, next) => {
    console.log(req.user);
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl; // Corrected: `redirectUrl`
        req.flash("error", "You must be logged in to create listing!");
        return res.redirect("/user/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    // Corrected: `redirectUrl` in the if condition
    if (req.session.redirectUrl) {
        res.locals.redirectUrl = req.session.redirectUrl; // Corrected: `redirectUrl`
    }
    next();
};

//creating middleware for editing and deleting the owner 
module.exports.isOwner= async(req,res,next) =>{
    let {id} =req.params;
     let listing =await Listing.findById(id);
     if(!listing||!listing.owner._id.equals(req.user._id)){
      req.flash("error","you dont have permission to edit ")
       return res.redirect(`/listings/${id}`);
    }
    next();
}

// Joi validation middleware
module.exports. validateListing = (req, res, next) => {
  const { error } = listingSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
};

// Joi validation middleware for reviews
module.exports.validateReview = (req, res, next) => {
  const { error } = reviewsSchema.validate(req.body);
  if (error) {
    const errMsg = error.details.map((el) => el.message).join(", ");
    throw new ExpressError(400, errMsg);
  } else {
    next();
  }
}
module.exports.isReviewAuthor = async (req, res, next) => {
    let { id, reviewid } = req.params;
    let review = await Listing.findById(reviewid);
    
    // Check if the review exists
    if (!review) {
        req.flash("error", "Review not found.");
        return res.redirect(`/listings/${id}`);
    }
    
    // Perform the author ownership check
    if (!review.author.equals(req.user._id)) {
        req.flash("error", "You are not the author of this review."); // Corrected flash key
        return res.redirect(`/listings/${id}`);
    }
    next();
};