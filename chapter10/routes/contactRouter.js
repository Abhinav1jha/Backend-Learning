//core module
const path=require('path');
//external module
const express=require('express');
//Local module
const rootDir=require('../utils/pathutil');

const contactRouter=express.Router();

contactRouter.get("/contact-us",(req,res,next)=>{
  res.sendFile(path.join(rootDir,"views","contactus.html"))
});
contactRouter.post("/contact-us",(req,res,next)=>{
  res.sendFile(path.join(rootDir,"views","contact-success.html"))
});


module.exports=contactRouter;
