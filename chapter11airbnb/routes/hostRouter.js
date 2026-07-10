//core modules
const path=require('path');//ye html ke  liye
//express modules
const express=require('express');
const hostRouter=express.Router();

//local modules
const rootdir=require("../utils/pathutil");

// hostRouter.get("/add-home",(req,res,next)=>{
//   res.sendFile(path.join(rootdir,'views','addhome.html'));
// })

hostRouter.get("/add-home",(req,res,next)=>{
  res.render('addhome',{pagetitle:'Add home to airbnb'});
})

const registeredhomes=[];

hostRouter.post("/add-home",(req,res,next)=>{
  console.log('Home registration successful for:', req.body,req.body.housename);
  registeredhomes.push({housename:req.body.housename});
  res.render('homeadded',{pagetitle:'Home added successfully'});
})

exports.hostRouter=hostRouter;
exports.registeredhomes=registeredhomes;