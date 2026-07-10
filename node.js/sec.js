//now we will see how to send the response on our server..jb bhi koi request aayegi toh uske according hume response bhi bhejna pdega
const http=require('http');
const server=http.createServer((req,res)=>{
  res.setHeader('Content-Type','text/html');
  res.write('<html>');
  res.write('<head><title>Abhinav</title></head>');
  res.write('<body><h1>Abhinav Anand</h1></body>');
  res.write('</html>');
  res.end();
});
const PORT=3000;
server.listen(PORT,()=>{
   console.log(`server is running on Port ${PORT}`);
})