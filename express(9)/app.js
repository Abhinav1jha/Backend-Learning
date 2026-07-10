//express modules
console.log("abhinav");
const express=require('express');
const app=express();

app.use((req,res,next)=>{
  console.log("first dummy middleware");
  next();//apne se niche wale ko call krega
});
app.use((req,res,next)=>{
  console.log("second dummy middleware",req.url,req.method);
  next();
});
// app.use((req,res,next)=>{
//   console.log("Third middleware");
//   res.send("<h1>Abhinav Anand</h1>");
// });

app.get("/",(req,res,next)=>{
  console.log("Handling / for get",req.url,req.method);
  res.send("<h1>Abhinav Anand</h1>");
});//ye ek paticular / wale ko hi handle krega

app.get("/contact-us",(req,res,next)=>{
  console.log("Handling /contact-us for get",req.url,req.method);
  res.send(
    `<h1>Please Give Your Details</h1>
    <form action="/contact-us" method="POST">
    <input type="text" name="name" placeholder="enter your name" />
    <input type ="email" name="email" placeholder="Enter your email"/>
    <input type="submit"/>
    </form>
  `);
});
app.post("/contact-us",(req,res,next)=>{
  console.log("handling post request");
  res.send(`<h1>Thanks</h1>`);
});




const PORT=3002;
app.listen(PORT,()=>{
  console.log(`server running on address http://localhost:${PORT}`);
});