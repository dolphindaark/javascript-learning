const express = require("express");
const app =express();
app.get("/anup",function(req,res){
    res.send("hekki samio");
});
app.listen(5000,()=>{
    console.log("server is running")
});