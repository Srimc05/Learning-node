const http= require('http')

const server= http.createServer(function(req,res){
    console.log(`Incoming request at [${Date.now()}]`);
    console.log(req.method);

    
    

    switch(req.url){
        case '/':
            res.writeHead(201);
            return res.end("You are in home");
        case "/contact":
            res.writeHead(201);
            return res.end("You are in my contacct page");
        case "/about":
            res.writeHead(201);
            return res.end("I am Srii")
        default:
            res.writeHead(404);
            return res.end("Welcome to borderland")

    }
    res.end(`Hey , can you accept my request? [${req.headers['accept-language']}]`);
})

server.listen(8000,()=>console.log(`server check : 8000`))
