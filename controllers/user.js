const User=require("../models/user.js");
//signin get
 module.exports.renderSingupForm=async(req,res)=>{
    res.render("users/signup.ejs")
};
//signin[post]
module.exports.userSignup=async(req,res,next)=>{
    try{
 let{username ,email,password}=req.body;
 const newUser= new User({email,username});
  const registeredUser=await User.register(newUser, password);
  console.log(registeredUser);
req.login(registeredUser, (err)=>{
    if(err){
        return next(err);
    }
    req.flash("success","Welcome to Wanderlust");
    res.redirect("/listings");
});
    }catch(e){
req.flash("error",e.message);
   res.redirect("/signup");
    }
};
//login get
module.exports.renderLoginForm=async(req,res)=>{
res.render("users/login.ejs");
};
//login post
 module.exports.userLogin= async(req,res)=>{
req.flash("success","welcome back to wanderlust!");
let redirectUrl=res.locals.redirectUrl ||"/listings";
res.redirect(redirectUrl);
  };

  //logout
 module.exports.logout=async(req,res)=>{
req.logout((err)=>{
    if(err){
       return next(err);
    }
    req.flash("success","you are logged out!");
    res.redirect("/listings");
})
 };
