
const express=require('express');

const app = express()//structure of express application

app.get('/',function(req,res){
    res.end("Home page babyy");
})

app.get("/contact",function(req,res){
    res.end("Contact me after 10pm");
})

app.get("/tweet",(req,res)=>{
    res.status(201).end("Here are your tweets");
})

app.post("/tweet",(req,res)=>{
    res.status(201).end("Tweet posted ");
})

app.listen(8000,()=>console.log("Hi from Server 8000 "))