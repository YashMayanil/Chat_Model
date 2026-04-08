const mongoose = require('mongoose');
const chat = require("./models/chat.js")
main().then(()=>console.log("Conncted succesfully to database"))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}


 let chats=[
    {
        from:"neha",
        to:"priya",
        msg:"Send me your notes..",
        created_at: new Date()
    },
 {
        from: "priya",
        to: "neha",
        msg: "Sure, sending now!",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "neha",
        msg: "Did you complete the assignment?",
        created_at: new Date()
    },
    {
        from: "neha",
        to: "rahul",
        msg: "Yes, just finished it.",
        created_at: new Date()
    },
    {
        from: "aditya",
        to: "priya",
        msg: "Can we meet tomorrow?",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "aditya",
        msg: "Yes, what time?",
        created_at: new Date()
    },
    {
        from: "neha",
        to: "aditya",
        msg: "Don’t forget the project deadline.",
        created_at: new Date()
    },
    {
        from: "aditya",
        to: "neha",
        msg: "Thanks for the reminder!",
        created_at: new Date()
    },
    {
        from: "rahul",
        to: "priya",
        msg: "Are you coming to the seminar?",
        created_at: new Date()
    },
    {
        from: "priya",
        to: "rahul",
        msg: "Yes, I’ll be there.",
        created_at: new Date()
    }
]

chat.insertMany(chats);
