const express = require("express");
const router = express.Router();
const handleErr = require("../utils/warpAsync.js");
const passport = require("passport");
const { saveUrl } = require("../middleware.js");
const {
  signupEjs,
  loginEjs,
  loginUser,
  logoutUser,
  signupUser,
} = require("../controllers/user.js");

router.route("/signup").get(signupEjs).post(handleErr(signupUser));
router
  .route("/login")
  .get(loginEjs)
  .post(
    saveUrl,
    passport.authenticate("local", {
      failureFlash: true,
      failureRedirect: "/login",
    }),
    loginUser
  );

router.get("/logout", logoutUser);

module.exports = router;
