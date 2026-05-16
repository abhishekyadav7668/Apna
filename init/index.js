const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");


mongoose.connect('mongodb://127.0.0.1:27017/wanderlusttt').
then(()=>{console.log("connected to DB")}).
catch(err=>{ console.log("error")})

const initDB = async () => {
  await Listing.deleteMany({});

  const newData = initData.data.map((obj) => ({
    ...obj,
    owner: new mongoose.Types.ObjectId("69c7effc6ab6cbc7ce2574cf"),
  }));

  await Listing.insertMany(newData);
  console.log("Data was initialized");
};

initDB();