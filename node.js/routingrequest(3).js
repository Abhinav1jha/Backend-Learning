const http=require('http');
const server=http.createServer((req,res)=>{
  res.setHeader('content-Type','text/html');
  res.write('<html>');
  res.write('<head><title>Abhinav</title></head>');
  if(req.url==='/'){
    res.write('<h1>welcome to home page</h1>');
    return res.end();
  }
  else if(req.url.toLowerCase()==='/product'){
    res.write('<h1>product</h1>');
    return res.end();
  }
  res.write('<body><h1>Abhinav Anand</h1></body>');
  res.write('</html>');
  return res.end();
});
const PORT=3000;
server.listen(PORT,()=>{
  console.log(`server is running on port ${PORT}`);
})
//set header se humara server browser ko bta rha h ki content html type ka aane wala h
//res.end()return krke bahar nikl jate h
