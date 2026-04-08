const express= require("express")
const app =express();
const mongoose = require('mongoose');
const path = require("path")
const chat = require("./models/chat.js")
const methodOverride = require("method-override")
require('dotenv').config();
const port=8000;

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}))
app.use(methodOverride("_method"));

main().then(()=>console.log("Connected successfully to database"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

//index route
app.get("/chats",async(req,res)=>{
    let chats=await chat.find()
    res.render("index.ejs",{chats})
})

// new chat route
app.get("/chats/new",(req,res)=>{
    res.render("new.ejs")
})

//create route
app.post("/chats",(req,res)=>{
    let {from,to,msg} =req.body;
    let newChat=new chat({
        from:from,
        to:to,
        msg:msg,
        created_at:new Date()
    })
    newChat.save()
    res.redirect("/chats")
})

//edit route
app.get("/chats/:id/edit",async(req,res)=>{
    let {id}= req.params;
    let chat1= await chat.findById(id);
    res.render("edit.ejs",{chat1})
})

//update route
app.put("/chats/:id",async(req,res)=>{
    let {id}= req.params;
    let {msg:newMsg}= req.body;
    let updatedChat = await chat.findByIdAndUpdate(id,{msg:newMsg},{runValidators:true,new:true});
    console.log(updatedChat);
    res.redirect("/chats")
})

//delete route
app.delete("/chats/:id",async(req,res)=>{
    let {id}= req.params;
    let deletedChat=await chat.findByIdAndDelete(id)
    res.redirect("/chats")
})

app.get("/",(req,res)=>{
    res.redirect("/chats")
})


app.listen(port,()=>{
    console.log("server is started...")
})
