//esme host wale kaam rhenge mtlb home ka get and post request
//ye jb hum kuch details fill krenge toh usko get krega and phir post krega ki home add ho gya successfully
const Home=require("../models/home");

exports.getaddhome=(req,res,next)=>{
  res.render("host/addhome",{//views me host wale folder se add home le liya
    pagetitle:"Add home to airbnb",
    currentpage:"addhome",
  });
};

exports.gethosthomes=(req,res,next)=>{
  Home.fetchAll((registeredhomes)=>{
    res.render("host/host-home-list",{
      registeredhomes:registeredhomes,
      pagetitle:"host homes list",
      currentpage:"host-homes",
    })
  })
}

exports.postaddhome=(req,res,next)=>{
  const {housename,price,location,rating,photourl}=req.body;
  const home=new Home(housename,price,location,rating,photourl);
  home.save();
  res.render("host/homeadded",{
    pagetitle:"home added successfully",
    currentpage:"homeadded"
  });
};