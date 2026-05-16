 const Listing = require("./models/listing");

module.exports.isLoggedIn = (req, res, next) =>{
    console.log(req.user);
    if(!req.isAuthenticated()){
        req.flash("error", "you must be logged into create listing!");
        return res.redirect("/login");
    }
    next();
}




module.exports.isOwner = async(req, res, next)=>{
   let { id } = req.params;
    let listing = await Listing.findById(id);
     if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash( "error", "you don't have permission to edit/delete");
        return res.redirect(`/listings/${id}`); 
        next();
}
}