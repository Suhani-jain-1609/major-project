const Listing=require("./models/listing");
const Review=require("./models/review");
const ExpressError= require("./utils/ExpressError.js");
const  {listingSchema,reviewSchema} =require("./schema.js");

module.exports.isLoggedIn=(req,res,next)=>{
    if(!req.isAuthenticated()){
        //original url ya newlisting wale url pr jana h
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","you must be logged in to create listing!");
        return res.redirect("/login");

    }
    
    next();
};
module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }
    next();
};
module.exports.isOwner=async(req,res,next)=>{
     let {id}=req.params;
     let listing=await Listing.findById(id);
     if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","you are not the owner of the listing");
      return  res.redirect(`/listings/${id}`);
     }
     next();
}
//user login nhi goga to uska original Url save  kea lenge then local ke andar redirect Url ko save kra lenge
module.exports. validateListing=(req,res,next)=>{
    let{error}=listingSchema.validate(req.body);
    if(error){
        let errMsg=error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400,  errMsg);
    }else{
        next();
    }
    };

//mergeParams:true// id parameter app.js mein hi ruk jata h review.js tk nhi jata

     module.exports.validateReview=(req,res,next)=>{
        console.log("validate Review called");
        let{error}=reviewSchema.validate(req.body);
        if(error){
            let errMsg=error.details.map((el)=> el.message).join(",");
            throw new ExpressError(400,  errMsg);
        }else{
            next();
        }
        };
        module.exports.isReviewAuthor=async(req,res,next)=>{
     let {id,reviewId}=req.params;
     let review=await Review.findById(reviewId);
     if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","you are not the author of the listing");
      return  res.redirect(`/listings/${id}`);
     }
     next();
}