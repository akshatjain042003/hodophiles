
const Reviews = require("../models/rviews.js");
const Listing = require("../models/listing.js");
module.exports.newReview=async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id);
    let newreview = new Reviews(req.body.review);
    newreview.author=req.user._id;
    listing.reviews.push(newreview);

    await newreview.save();
    let savedreview = await listing.save();

    console.log("Review Saved")
    console.log(savedreview)
    req.flash("sucess","Review Added")
    res.redirect(`/listings/${id}`)
}

module.exports.deleteReview=async (req, res) => {
    let { id, revid } = req.params;
    await Reviews.findByIdAndDelete(revid);
    await Listing.findByIdAndUpdate(id, { $pull: { reviews: revid } });
    res.redirect(`/listings/${id}`)
}