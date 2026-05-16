
const express =  require("express");
const app = express();
const users = require("./routes/user.js");
const posts = require("./routes/post.js");
const cookieParser = require("cookie-parser");
const session = require("express-session")

app.use(session({secret: "mysupersecretstring"}))


app.get("/reqcount", (req, res)=>{
   if( req.session.count) {
    req.session.count++;
   }else{
    req.session.count = 1;
   }
   
})


// app.get("/test", (req, res)=>{
//     res.send("test-successfull")
// })






app.listen(3000, ()=>{
    console.log("server is working on port 3000")
})