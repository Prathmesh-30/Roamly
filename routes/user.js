const express = require("express");
const router = express.Router();
const passport = require("passport");
const wrapAsync = require("../utils/wrapAsync.js");

const userController = require("../controllers/users.js");
const { saveRedirectUrl } = require("../middleware.js");

// Routes for signup (GET and POST)
router.route("/signup")
  .get(userController.renderSignupForm)
  .post(wrapAsync(userController.signUp));

// Routes for login (GET and POST)
router.route("/login")
  .get(userController.renderLoginForm)
  .post(
    saveRedirectUrl,
    passport.authenticate("local", {
      failureRedirect: "/login",
      failureFlash: true,
    }),
    userController.login
  );

// Route for logout
router.get("/logout", userController.logout);

module.exports = router;
