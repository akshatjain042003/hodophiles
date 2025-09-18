const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const handleErr = require("../utils/warpAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const { isLoggedin, isOwner, validatefunc } = require("../middleware.js");
const {
  index,
  show,
  newList,
  deleteList,
  renderNewForm,
  updateList,
  editList,
} = require("../controllers/listing.js");
const multer = require("multer");
const { storage } = require("../couldConfig.js");
const Upload = multer({ storage: storage });

//index route
router.get("/", handleErr(index));

// new Listing
router.get("/new", isLoggedin, renderNewForm);
// Save new Listing

router.post(
  "/save",
  isLoggedin,
  Upload.single("image"),
  validatefunc,
  handleErr(newList)
);

router
  .route("/:id")
  .get(handleErr(show))
  .delete(isLoggedin, isOwner, handleErr(deleteList))
  .put(isLoggedin, isOwner,Upload.single("image"), validatefunc, handleErr(updateList));

//Edit Listing
router.get("/:id/edit", isLoggedin, isOwner, handleErr(editList));

module.exports = router;
