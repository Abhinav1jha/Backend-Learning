//core modules
const path=require('path');

//express module
const express=require('express');

//Local modules
const userRouter=require("./routes/userRouter");
const hostRouter=require("./routes/hostRouter");
const rootdir=require("./utils/pathutil");

const app=express();
app.use(express.urlencoded());
app.use(userRouter);
app.use("/host",hostRouter);

app.use((req,res,next)=>{
  res.status(404).sendFile(path.join(rootdir,'views','404.html'));
})

const PORT=3003;
app.listen(PORT,()=>{
  console.log(`server is running on address http://localhost:${PORT}`);
});
