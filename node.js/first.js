//creating a server
const http=require('http');
const server=http.createServer((req,res)=>{
  console.log(req);
});
const PORT=3000;
server.listen(PORT,()=>{
  console.log(`server running at http://localhost:${PORT}`);
});
//now we will see how to send the response on our server..jb bhi koi request aayegi toh uske according hume response bhi bhejna pdega
