const http=require('http');
const server=http.createServer((req,res)=>{
  res.setHeader('content-Type','text/html');
  //form bna rhe hum ek jisme kuch action hoga toh wo
  //submit-details pe jayega
  //input bna liya ek aur uska type text rkha,ek name rkha 
  //usko key dene ke liye 
  //ek label bnaya jisme for=male diya mtlb jiski id male 
  //hogi uspe ye label lgega
  //input bnaya radio type ka with id male and female 
  // name=gender rkh diya dono ka same taki ek baar me ek 
  // hi click ho paye and value=male and female de di
  if(req.url=="/"){
  res.write(`
    <html>
    <head><title>Abhinav</title></head>
    <body><h1>enter your details:</h1>
    <form action="/submit-details" method="POST">
    <input type="text" name="username" placeholder="enter your name">
    <br>
    <label for="male">Male</label>
    <input type="radio" id="male" name="gender" value="male"/>
    <label for="female">Female</label>
    <input type="radio" id="female" name="gender" value="female">
    <input type="submit" value="submit">
    </form>
    </body>
    </html>
  `);
  return res.end();
  }
  else if(req.url.toLowerCase()==="/submit-details" && req.method==="POST"){
    fs.writeFileSync('user.txt','Abhinav Anand');//mtlb file me likh do abhinav anand user.txt type ka
    //sync mtlb synchronous yani pehle write hoga uske baad hi browser aage badhega
    res.statusCode=302;//ye browser ko redirect kr rha h
    res.setHeader('Location','/');//yhan redirect hoke wo homepage pe jayega
  }

});
const PORT=3000;
server.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`);
})