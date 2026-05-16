const Listing = require("../models/listing");


module.exports.index = async(req, res)=>{
  const allListings = await Listing.find({});
  res.render("listings/index", {allListings});
};

 module.exports.renderNewForm = (req, res) =>{
    res.render("listings/new.ejs");
};

module.exports.showListing = async(req, res) =>{
    let {id} = req.params;
    const listing =  await Listing.findById(id).populate("reviews").populate("owner");
    if(!listing){
        req.flash("error", "Listing requested for dose not exist! ");
       return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show", { listing });
};

module.exports.createListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;
   
   if(!req.body.listing){
    throw new expressError(404, "send valid data for listing")
   }
   const newListing = new Listing(req.body.listing);
   newListing.owner =req.user._id;
   newListing.image = {url, filename};
   await newListing.save();
   req.flash("success", "New listing created");
   res.redirect("/listings");
};