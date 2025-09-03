const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");

const Listing = require("../models/listing.js");
const {isLoggedin,isOwner,validateListing}=require("../middleware.js");
const listingController=require("../controllers/listings.js")
const multer=require("multer");
const upload=multer({dest:'uploads/'})


router
  .route("/")
  .get(wrapAsync(listingController.index)) // Index Route
  .post(
    isLoggedin,
    upload.single("listing[image]"), // Add Multer middleware here
    validateListing,
    wrapAsync(listingController.createListing) // Post Route
  );


    // New Route
router.get("/new", isLoggedin,(listingController.renderNewForm));

router
  .route("/:id")
  .get( wrapAsync(
    listingController.showListing))//show route
  .put(
    isLoggedin,isOwner, 
    validateListing, wrapAsync
    (listingController.updateListing))//update route
   . delete(isLoggedin,isOwner, wrapAsync
    (listingController.destroyListing));//delete route


// Edit Route
router.get("/:id/edit",isLoggedin,isOwner, wrapAsync(listingController.renderEditForm));

module.exports = router;