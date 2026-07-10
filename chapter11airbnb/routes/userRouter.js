//core modules
const path=require('path');//ye html ke  liye
//express modules
const express=require('express');
const userRouter=express.Router();

//local modules
const rootdir=require("../utils/pathutil");

const {registeredhomes}=require('./hostRouter');

userRouter.get("/",(req,res,next)=>{
  console.log(registeredhomes);
  res.render('home',{registeredhomes:registeredhomes,pagetitle:'airbnb home'});
})

module.exports=userRouter;