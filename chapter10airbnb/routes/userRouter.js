//core modules
const path=require('path');//ye html ke  liye
//express modules
const express=require('express');
const userRouter=express.Router();

//local modules
const rootdir=require("../utils/pathutil");

userRouter.get("/",(req,res,next)=>{
  res.sendFile(path.join(rootdir,'views','home.html'));
})

module.exports=userRouter;