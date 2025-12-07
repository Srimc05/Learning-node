const express=require('express')
const app=express()

const port=8000

//plugins for paring json body
app.use(express.json());

const books=[
    {id:1, title:"Book One",author:"Author One"},
    {id:2,title:"Book Two",author:"Author Two"},
    {id:3,title:"Book Three",author:"Author Three"},
]


//routes

app.get('/books',(req,res)=>{
    res.setHeader('x-piy','srii');
    res.json(books);
})

app.get('/books/:id',(req,res)=>{
    const id=req.params.id;

    if(isNaN(id)){
        return res.status(400).json({error:"bad request babyyy,, id must be a type number"})
    }

    const book=books.find(e=> e.id==id);///select * from books where id={id}
    if(book){
        res.status(200).json(book);
    }else{
        res.status(404).json({error: " Book not found babbyy"})
    }

})


app.post("/books",(req,res)=>{
    const {title,author}=req.body;
    const id=books.length+1;
    if(!title || title=="") return res.status(400).json({error:"No title provided benstokes"});
     if(!author || author=="") return res.status(400).json({error:"No author provided benstokes"});
     const book={ 
        id,
        title,
        author
     }
     books.push(book);
     return res.status(201).json({message:"Book created successfully",id})
    

})

app.delete("/books/:id",(req,res)=>{
    const id=req.params.id;

    if(isNaN(id)){
        res.status(400).json({error:"bad request babyy"});

    }
    const bookindexdel=books.find(e=>e.id==id);
    if(bookindexdel<0){
        return res.status(404).json({error:`Book with ${id} ID is not found baby`});
    }

    books.splice(bookindexdel,1);
    return res.status(200).json({message:`Book with ${id} ID is deleted successfully baby`});


})

app.listen(port,()=> console.log("Server running at 8000"))