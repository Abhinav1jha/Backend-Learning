exports.pagenotfound=(req,res,next)=>{
  res.status(404).render("404",{pagettitle:"Page not found",currentpage:"404"});
};
