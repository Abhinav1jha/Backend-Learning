//core modules
const path=require('path');//ye html ke  liye
//express modules
const express=require('express');
const hostRouter=express.Router();

//local modules
const rootdir=require("../utils/pathutil");

hostRouter.get("/add-home",(req,res,next)=>{
  res.sendFile(path.join(rootdir,'views','addhome.html'));
})

hostRouter.post("/add-home",(req,res,next)=>{
  res.sendFile(path.join(rootdir,'views','homeadded.html'));
})

module.exports=hostRouter;