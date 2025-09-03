const mongoose = require("mongoose");
const reviews = require("./reviews"); // This line might be a typo. It should likely be the Review model.
const Schema = mongoose.Schema;

// Make sure you require the correct model file here
const Review = require("./reviews.js"); // Assuming your Review model is in a file named review.js

const listingSchema = new Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  image: {
    type: String,
    default: "https://images.unsplash.com/photo-1625505826533-5c80aca7d157?auto=format&fit=crop&w=800&q=60",
    set: v => (typeof v === "string" && v.trim() !== "" ? v.trim() : undefined),
  },
  price: { type: Number, required: true, min: 0 },
  location: { type: String, required: true },
  country: { type: String, required: true },
  reviews: [
    {
      type: Schema.Types.ObjectId,
      ref: "Review",
    }
  ],
  owner:{
    type:Schema.Types.ObjectId,
    ref:"User",
  }
});

// The corrected post middleware
listingSchema.post("findOneAndDelete", async (listing) => {
  if (listing) {
    await Review.deleteMany({ _id: { $in: listing.reviews } });
  }
});

module.exports = mongoose.model("Listing", listingSchema);