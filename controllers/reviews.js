const Listing =require("../models/listing.js");
const Review =require("../models/review");


module.exports.createReview=async(req,res)=>{
        console.log("Review Route Hit");
        console.log(req.user);
let listing =await Listing.findById(req.params.id);
let newReview=new Review (req.body.review);
newReview.author=req.user._id;//aauthor kon hoga
listing.reviews.push(newReview._id); //listing ka review array

 await newReview.save(); 
    await listing.save(); 
   req.flash("success", "new Review Created");
  res.redirect(`/listings/${listing._id}`)
};
//delete
module.exports.destroyReview=async(req,res)=>{
         console.log("DELETE ROUTE HIT");
let{id,reviewId}=req.params;

await Listing.findByIdAndUpdate(id,{$pull: {reviews: reviewId}});
await Review.findByIdAndDelete(reviewId);
    req.flash("success","Review Deleted!");
res.redirect(`/listings/${id}`);
};