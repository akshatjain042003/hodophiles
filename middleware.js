
const Listing = require("./models/listing.js");
const Reviews = require("./models/rviews.js");
const { listingSchema ,reviwschm } = require("./Schema.js");
const ExpressError = require("./utils/ExpressError.js");
module.exports.isLoggedin = (req, res, next) => {
    if (req.isUnauthenticated()) {
        req.session.redirectUrl=req.originalUrl;
        req.flash("error", "Please signin first");
        return res.redirect("/login")
    }
    next();
}

module.exports.saveUrl= (req, res, next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
}


module.exports.isOwner=async (req, res, next) => {
    const { id } = req.params;
    const listing= await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","you dont have permission")
        return res.redirect(`/listings/${id}`)
    }
    next();
}

module.exports.validatefunc = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    console.log(error);
    if (error) {
        throw new ExpressError(400, error);
    } else {
        next();
    }
}

module.exports.validRev = (req, res, next) => {
    let { error } = reviwschm.validate(req.body);
    console.log(error);
    if (error) {
        throw new ExpressError(400, error);
    } else {
        next();
    }
}

module.exports.isReviewAuthor=async (req, res, next) => {
    const { id,revid } = req.params;
    const review= await Reviews.findById(revid);
    console.log("revid:",review.author)
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","You can't delete this review")
        return res.redirect(`/listings/${id}`)
    }
    next();
}
