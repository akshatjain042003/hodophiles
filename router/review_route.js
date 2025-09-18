const express = require("express");
const router = express.Router({mergeParams:true});
const handleErr = require("../utils/warpAsync.js");
const {validRev, isLoggedin,isReviewAuthor}=require("../middleware.js")
const { newReview, deleteReview } = require("../controllers/review.js");



router.post("/",isLoggedin, validRev, handleErr(newReview))

router.delete("/:revid",isLoggedin,isReviewAuthor, handleErr(deleteReview))

module.exports = router;