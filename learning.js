// /*console.log("hello world,babyy"); 
// process.stdout.write("Opps");
// //console.table({city:""})

// let sc="Srii"
// let al=100
// let boo=true

// let teatypes=["green","black","lemon","orange"]
// let user={
//     name:"Sri",
//     age:"20",
//     isSingle:true
// };

// //string 
// let num1=15;
// console.log(num1)
// console.log(typeof num1)
// let anotherbal=new Number(120);
// console.log(anotherbal.valueOf())
// console.log(typeof anotherbal)

// let fir;
// console.log(fir);

// let mystring="hello"
// let stringone="hollaaa "

// let username='hiteh'
// let gree=`helloooo ${username}`;
// console.log(gree);
// */

// let name1="sriii";
// let name2="sriiii";
// if(name1==name2){
//     console.log("hey sri,, nice to meet you")
// }else{
//     console.log("call sriii");
// }

// let teaflavors=["green tea","black tea","oolong tea"];
// let firsttea=teaflavors[0];
// console.log(firsttea)

// // let teaflavours=["green tea","black tea","oolong tea"];
// // let firsttea=teaflavours[0];
// // console.log(firsttea);

// // let teaflo=new Array("green tea","black tea","oolong tea");
// // console.log(teaflo[0]);

// // let cities=["london","tokyo","paris","new york"];
// // let flavcity=cities[2];
// // console.log(flavcity)

// // let teatype=["herbal tea","white tea","masala tea"]
// // let sec=teatype[1];
// // console.log(sec)

// // let cityvis=["Mumbai","sydney"];
// // cityvis.push("berlin");
// // console.log(cityvis)


// // let teaorders=["chai","iced tea","matcha","earl grey"]
// // let lastorder=teaorders[teaorders.length-1];
// // let lap=teaorders.pop()
// // console.log(lastorder)


// // let populartea=["green tea","oolong tea","chai"];
// // let softcopytea=populartea;
// // console.log(populartea);
// //softcopytea.pop()
// // console.log(softcopytea);


// // let topcit=["berlin","singapore","new york"];
// // let hardcit=[...topcit];

// // let haard=topcit.slice();
// // hardcit.pop()
// // console.log(topcit); 
// // console.log(hardcit);
// // console.log(haard)

// // let euro=["paris","rome"];
// // let asia=["tokyo","bangkok"]
// // let worldcity=euro.concat(asia);
// // //worldcity=euro+","+asia
// // //worldcity=[...asia]
// // console.log(worldcity);

// // let cityy=["tokyo","london","cape town","vancover"];
// // let islond=cityy.includes("chennai")
// // console.log(islond)


const http=require('http');
const server=http.createServer(function(req,res){
    console.log("I got a incoming request");
    res.writeHead(200);
    res.end("HEllo from the other side");
})

server.listen(8000 , function(){
    console.log("Server is runnong:");
})