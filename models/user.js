const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose");

const UserSchema = new Schema({
    email: {
        type: String,
        required: true,
    },
});

const options = {};
UserSchema.plugin(passportLocalMongoose, options);

// Corrected: Use 'UserSchema' (with a capital 'U') to create the model
const User = mongoose.model("User", UserSchema);

module.exports = User;