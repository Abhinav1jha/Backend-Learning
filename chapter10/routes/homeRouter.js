//core module
const path=require('path');
//external module
const express=require('express');
//Local module
const rootDir=require('../utils/pathutil');

const homeRouter=express.Router();

homeRouter.get("/",(req,res,next)=>{
  console.log("Handling / For get",req.url,req.method);
  res.sendFile(path.join(rootDir,"views","home.html"))
});
module.exports=homeRouter;
