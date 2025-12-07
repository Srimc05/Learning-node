const http = require("http");
const fs=require("fs");

const server = http.createServer(function (req, res) {
  const method = req.method;

  const log=`\n[${Date.now()}] : ${method} : ${req.url}`

  fs.appendFileSync("log.txt",log,'utf-8');
  switch (method) {
    case "GET": {
      switch (req.url) {
        case "/":
          res.writeHead(200);
          return res.end("Hello from server");
        case "/contactus":
          res.writeHead(200);
          return res.end("Contact srisrisri050505@gmail.com and 9999999999");
        case "/tweet":
                res.writeHead(201);
                return res.end("Tweet has been displayed");
        
      }

    }
    break;
    case "POST":{
        switch(req.url){
            case "/tweet":
                res.writeHead(201);
                return res.end("Tweet has been created");
        }

    }
  }

  res.writeHead(404);
});

server.listen(7000, () => console.log("server is running at 7000"));
