const User = require("../models/user.js");

module.exports.signupEjs=(req, res) => {
    res.render("users/signup.ejs");
}

module.exports.loginEjs=(req, res) => {
    res.render("users/login.ejs");
}

module.exports.loginUser=async(req, res) => {
    
    req.flash("sucess", "Welcome back to Hodophile");
    res.redirect(res.locals.redirectUrl||"/listings");
}

module.exports.logoutUser=(req,res,next)=>{
    req.logOut((err)=>{
        if(err){
            return next(err);
            
        }
        req.flash("sucess","You are logged out!")
        res.redirect("/listings")
    })
}

module.exports.signupUser=async (req, res) => {
    try {
        let userinfo = req.body;
        const newUser = new User({
            email: userinfo.email,
            username: userinfo.username
        })
        const save = await User.register(newUser, userinfo.password)
        req.login(save,(err)=>{
            if(err){
                return next(err);
            }
            req.flash("sucess", "Welcome to Hodophile");
            res.redirect("/listings");
        })
        // console.log(save);
        
    }
    catch (err) {
        req.flash("error", err.message);

        res.redirect("/signup");
    }

}