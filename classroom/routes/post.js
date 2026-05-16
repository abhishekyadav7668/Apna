
const express = require("express");
const router = express.Router();

//post
//index-post
router.get("/", (req, res)=>{
    res.send("get for user")
})

//show post
router.get("/:id", (req, res)=>{
    res.send("get for show user")
})

//post-post
router.post("/", (req, res)=>{
    res.send("post for user")
})

//delete-post
router.delete("/:id", (req, res)=>{
    res.send("delete for user")
})

module.exports =   router;