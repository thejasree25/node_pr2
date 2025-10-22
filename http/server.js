const http=require('http');
//create server using  http.create server
const server=http.createServer((req,res)=>{
    console.log(res,'req');
    res.writeHead(200,{"content-type":"text/plain"});
    res.end("hello node js from http module")
})
const port=3000;
//listening to the port
server.listen(port,()=>{
    console.log("server is now listening to the port");
})