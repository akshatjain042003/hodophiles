const Listing = require("../models/listing.js");
const ExpressError = require("../utils/ExpressError.js");
const { geocoding, config } = require("@maptiler/client");

// Configure MapTiler client for backend
config.apiKey = process.env.MAP_TOKEN;

module.exports.index = async (req, res) => {
  const lists = await Listing.find({});
  res.render("listings/index.ejs", { lists });
  console.log(res.locals.currUser);
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/add.ejs");
};

module.exports.show = async (req, res) => {
  let { id } = req.params;
  const item = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  if (!item) {
    req.flash("error", "Listing not found");
    res.redirect("/listings");
  } else {
    res.render("listings/show.ejs", { item });
  }
};

module.exports.newList = async (req, res, next) => {
  
  
  let url = req.file.path;
  let filename = req.file.filename;

  const { title, description, image, location, price, country } = req.body;
  const geoData = await geocoding.forward(location, { limit: 1 });
  console.log("Geocoding result:", geoData.features[0].geometry);

  const newitem = new Listing({
    title: title,
    description: description,
    image: { url, filename },
    price: price,
    location: location,
    country: country,
    owner: req.user._id,
    geometry:geoData.features[0].geometry
  });
  let response = await newitem.save();
  console.log(response);
  req.flash("sucess", "new listing created");
  res.redirect("/listings");
};

module.exports.deleteList = async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id)
    .then(() => {
      req.flash("sucess", "Listing Deleted");
      res.redirect("/listings");
      console.log("deleted");
    })
    .catch((err) => {
      res.send(err);
    });
};

module.exports.updateList = async (req, res) => {
  const { id } = req.params;
  if (!req.body) {
    throw new ExpressError(400, "send valid data");
  }
  let listing = await Listing.findByIdAndUpdate(id, { ...req.body });

  if (typeof req.file!=="undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = { url, filename };
    await listing.save();
  }

  res.redirect(`/listings/${id}`);
};

module.exports.editList = async (req, res) => {
  const { id } = req.params;
  const item = await Listing.findById(id);
  if(!item){
    req.flash("error","listing you requested doesnot exist")
    res.redirect("/listings")
  }
  let Orgimage=item.image.url
  
  let OrgImage=Orgimage.replace("/upload","/upload/w_250")
  console.log(".........",OrgImage)
  res.render("listings/edit.ejs", { item ,OrgImage });
};
