const Listing =require("../models/listing.js");
const axios = require("axios");
 //index
module.exports.index=async (req,res)=>{
    const allListings=await Listing.find({});
 res.render("listings/index",{allListings});
   
};

//new route
module.exports.renderNewForm=(req,res)=>{
    res.render("listings/new");
};
//show route
module.exports.showListing=async(req,res)=>{
let {id}=req.params;
const listing =await Listing.findById(id)
.populate(
    {path:"reviews",
     populate: {
      path:"author",
    },
})
.populate("owner");
if(!listing){
    req.flash("error","Listing you requested for does not exist");
     return res.redirect("/listings");
}
listing.reviews.forEach((review) => {
    console.log("Review:", review._id);
    console.log("Author:", review.author);
});
res.render("listings/show" ,{listing});

};
//create
module.exports.createListing =async(req,res,next)=>{
  let url=  req.file.path;
  let filename=req.file.filename;
  console.log(url, "..", "filename");
    if(!req.body.listing){
        throw new ExpressError(400,"send valid data for listing ")
    }
 const newListing=new Listing(req.body.listing);
//map
const address = `${newListing.location}, ${newListing.country}`;

const response = await axios.get(
  "https://nominatim.openstreetmap.org/search",
  {
    params: {
      q: address,
      format: "json",
      limit: 1,
    },
    headers: {
      "User-Agent": "Wanderlust App",
    },
  }
);

if (response.data.length > 0) {
  newListing.geometry = {
    type: "Point",
    coordinates: [
      parseFloat(response.data[0].lon),
      parseFloat(response.data[0].lat),
    ],
  };
}
//map finish
newListing.owner=req.user._id;
newListing.image={url,filename};
   await newListing.save();
   req.flash("success","new Listing created");
   res.redirect("/listings");
    };
    //edit
    module.exports.editListing=async (req,res)=>{
        let {id}=req.params;
        const listing=await Listing.findById(id);
        if(!listing){
        req.flash("error","Listing you requested for does not exist");
         return res.redirect("/listings");
    }
let originalImageUrl=listing.image.url;
originalImageUrl=originalImageUrl.replace("/upload","/upload/h_300,w_250");
        res.render("listings/edit",{listing, originalImageUrl});
    
    };


    //update route
     module.exports.updateListing=async(req,res)=>{
         if(!req.body.listing){
        throw new ExpressError(400,"send valid data for listing ")
    }
       const { id } = req.params; 
    let listing= await Listing.findByIdAndUpdate(id, req.body.listing,
        {runValidators:true}
     );
     if(typeof req.file!=="undefined"){
    let url=  req.file.path;
  let filename=req.file.filename;
 listing.image={url, filename};
 await listing.save();
     }
   

     req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`);

};
module.exports.destroyListing=async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listing Deleted!");
    res.redirect("/listings");
};