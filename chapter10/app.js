//express modules
//esme hum dekhenge ki routes kese bnate h mtlb sb kuch app.js me na likh kr hum import krenge and similarly html files bhi alg jagah bnayenge.


const express=require('express');
const app=express();
//Local modules
const homeRouter=require('./routes/homeRouter');
const contactRouter=require('./routes/contactRouter');


app.use(homeRouter);
app.use(contactRouter);






const PORT=3001;
app.listen(PORT,()=>{
  console.log(`server running on address http://localhost:${PORT}`);
});