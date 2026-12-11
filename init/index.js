const mongoose=require("mongoose");
let sampleListings=require("./data.js").data;
const Listing =require("../models/listing.js")
let MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";
main().then(()=>{
    console.log("connected to DB");
})
    .catch((err)=>{
        console.log(err);
    
});
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB=async ()=>{
    await Listing.deleteMany({});
    sampleListings =sampleListings.map((obj)=>({...obj, owner:"6a42dd27cee70e82d0c82c52"}));
    await Listing.insertMany(sampleListings);
    console.log("data was initialized");
};
initDB();
