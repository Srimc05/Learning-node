// // console.log("Hello world");
// // const a=1;
// // const b=3;
// // const sum=a+b;
// //  console.log("The sum is",sum)
// const fss=require("fs")
// ///console.log(fss)

// const content = fss.readFileSync("Hello.txt","utf-8")
// console.log(content)

// const Eventemitter = require("events");

// const eventemitter=new Eventemitter();
// eventemitter.on("sayMyName",(name)=>{
//     console.log(`our Name is ${name}`);
// })
// eventemitter.once("sayme",()=>{
//     console.log(`our Name is me`);
// })
//emit the event
// eventemitter.emit("sayMyName","Srii");
// eventemitter.emit("sayMyName","Srii");
// eventemitter.emit("sayme");
// eventemitter.emit("sayme");
// const mylistener= ()=>{
//     console.log("I am a Test Listerner");
// }
// eventemitter.on("test",mylistener);
// eventemitter.emit("test");
 
// const EventEmitter = require("events");

// class Chat extends EventEmitter{
//     sendMessage(msg){
//         console.log(`message has been sent ${msg}`);
//         this.emit("Message Recived",msg);
//     }
// }
// const chat= new Chat()
// chat.on("messageRecieved",(msg)=>{
//     console.log(`new Message ${msg}`)
// })

// chat.sendMessage("Hello Srii")

// const EventEmitter = require("events");
// const eventemitter=new EventEmitter();

// eventemitter.on("error",(err)=>{
//     console.error(`error occured : ${err.message}`);
// })

// eventemitter.emit("error",new Error("Something something "))

