if (process.env.NODE_ENV!="production"){
require('dotenv').config()
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");

const ejs = require("ejs");
const path = require("path");
const MethodOverride = require("method-override");
const ejsMate = require("ejs-mate")
const handleErr = require("./utils/warpAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const { reviwschm } = require("./Schema.js");
const listingSchema = require("./Schema.js");
const Listing = require("./models/listing.js");
const Reviews = require("./models/rviews.js");
const listings_route = require("./router/listing_route.js");
const review_route = require("./router/review_route.js");
const user_route = require("./router/user_route.js");
const session=require("express-session")
const MongoStore = require("connect-mongo")
const flash= require("connect-flash")
const passport=require("passport")
const localStratergy=require("passport-local")
const User=require("./models/user.js");

const MONGODB_URI = process.env.MONGODB_URI 

const store =MongoStore.create({
    mongoUrl:MONGODB_URI,
    crypto:{
        secret:process.env.APP_SECRET
    },
    touchAfter:24*3600
})

store.on("error",()=>{
    console.log("ErrOR IN MONGO STORE")
})
const sessionotiopns={
    store,
    saveUninitialized:true, 
    resave:false,
    secret:process.env.APP_SECRET,
    cookie:{
        expires:Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge: 7 * 24 * 60 * 60 * 1000,
    }
}


app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"))
app.use(express.urlencoded({ extended: true }))
app.use(MethodOverride("_method"))
app.use(express.static(path.join(__dirname, "public")))

app.engine("ejs", ejsMate)


main()
    .then(() => {
        console.log("Connection successful");
    })
    .catch(err => console.log(err));

async function main() {
    // Replace with your MongoDB Atlas connection string
    await mongoose.connect(MONGODB_URI, {
        useNewUrlParser: true,
        useUnifiedTopology: true
    });
}



app.get("/", (req, res) => {
    res.redirect("/listings")
    console.log(data);
})



app.use(session(sessionotiopns))
app.use(flash())

app.use(passport.initialize());
app.use(passport.session());
passport.use(new localStratergy(User.authenticate()))
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser())

app.use((req,res,next)=>{
    res.locals.sucess=req.flash("sucess")
    res.locals.err=req.flash("error")
    res.locals.currUser=req.user;
    next();
})

// app.get("/demouser",async(req,res)=>{
//     let fakeuser = new User({
//         email:"faker@gmail.com", 
//         username:"testUser123"
//     })

//     let newuser=await User.register(fakeuser,"helloWorld")
//     res.send(newuser)
// })

app.use("/listings", listings_route)
app.use("/listings/:id/reviews", review_route)
app.use("/", user_route)

app.use((req, res, next) => {
    next(new ExpressError(404, "Page not found"));
})


app.use((err, req, res, next) => {
    let { status = 500, message } = err
    // res.status(status).send(message)
    res.status(status).render("err.ejs", { status, message })
})


app.listen(8080, () => {
    console.log("server listening to port 8080")
})