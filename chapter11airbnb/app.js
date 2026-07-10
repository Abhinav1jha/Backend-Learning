//core modules
const path=require('path');

//express module
const express=require('express');

//Local modules
const userRouter=require("./routes/userRouter");
const {hostRouter}=require("./routes/hostRouter");
const rootdir=require("./utils/pathutil");

const app=express();
app.set('view engine', 'ejs');
app.set('views', 'views');
app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter);

app.use(express.static(path.join(rootdir, 'public')))//ye kisi static css ko use krne ke liye..public file ko access krne ke liye

// app.use((req,res,next)=>{
//   res.status(404).sendFile(path.join(rootdir,'views','404.html'));
// })

app.use((req,res,next)=>{
  res.status(404).render('404',{pagetitle:'Page not found'});
})

const PORT=3006;
app.listen(PORT,()=>{
  console.log(`server is running on address http://localhost:${PORT}`);
});
