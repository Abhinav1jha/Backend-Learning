const http=require('http');
const fs=require('fs');
const server=http.createServer((req,res)=>{
  console.log(req.url,req.method);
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
    const body=[];
    req.on('data',(chunk)=>{
      console.log(chunk);
      body.push(chunk);
    });
    //on mtlb listen kr rhe h and then un chote chote chunks ko print kra rhe h

    //ab hum esko ek buffer me daal denge
    req.on("end",()=>{
      const parsedbody=Buffer.concat(body).toString();
      console.log(parsedbody);
    

    //ye abhi parsed nhi h and hum esko key value pair ke form me laayenge.uske 2 ways and unke liye hun URLSearchParams ka use krte h
    const params=new URLSearchParams(parsedbody);
    const bodyobject={};
    for(const [key,val] of params.entries()){
      bodyobject[key]=val;
    }
    console.log(bodyobject);
    //esko hi krne ka ek dusra way h
    const bodyobject2=Object.fromEntries(params);
    console.log(bodyobject2);

    //ab esko file me write krdenge
    fs.writeFileSync('user.txt',JSON.stringify(bodyobject));


  });

    res.statusCode=302;
    res.setHeader('Location','/');
    return res.end();
  }

});
const PORT=3000;
server.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`);
})

//module.exports=requestHandler export krne ke liye kisi function ko
//const userhhandler=require('./user');
