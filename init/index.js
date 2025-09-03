const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
// Corrected code with proper syntax for the map function and owner assignment
const dataWithOwner= initData.data.map((obj) => ({
  ...obj,
  owner: '68aa04f8cb63593d3a39fa1f', // Corrected: owner property assigned
}));

await Listing.insertMany(dataWithOwner);
console.log("data was initialized");
};

initDB();