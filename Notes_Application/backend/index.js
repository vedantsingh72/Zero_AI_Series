import express from "express";
import cors from "cors";
import {users,Notes} from "./models.js";
import jwt from "jsonwebtoken";
const app=express();

app.use(cors());
app.use(express.json());


app.get("/",(req,res)=>{
       res.send("Hello World");
})


app.post("/signup", async (req,res)=>{
       const username = req.body.username;
       const password = req.body.password;
       
       const existingUser = await users.findOne({ username });

       if (existingUser) {
        return res.send("User already exists");
       } 
        else{
                 users.create({
                       username:username,
                       password:password,
                 });
                 res.send("User created successfully");
        }
});


app.post("/login", ( async (req,res)=>{
         const username = req.body.username;
         const password = req.body.password;

         const user = await users.findOne({ username, password });
         if(!user){
              res.send("Invalid username or password");
         }
         else{
                const token = jwt.sign({
                    username:username,
                }, process.env.JWT_SECRET);

                res.send({ token });
                setLocalStorage("token",token);
         }
}));



app.post("/create/:userId", (req,res)=>{
       const token =req.headers.authorization.split("")[1];
        if(token){
               const decoded=jwt.verify(token,process.env.JWT_SECRET);
                const title=req.body.title;
                const description= req.body.description;
                const userId=req.body.userId;
                const notes={title ,description ,userId};
                Notes.create(notes);
                res.send("Notes created successfully");

        }
        else{
              res.send("Invalid token");
        }
});


app.put("/update/:userId",(req,res)=>{
        const token =req.headers.authorization.split("")[1];
        if(token){
               const decoded=jwt.verify(token,process.env.JWT_SECRET);
                const title=req.body.title;
                const description= req.body.description;
                const userId=req.body.userId;
                const notes={title ,description ,userId};
                Notes.findByIdAndUpdate(userId, notes);
                res.send("Notes updated successfully");
        }
        else{
              res.send("Invalid token");
        }
});


app.delete("/delete/:userId" ,(req,res)=>{
         const token =req.headers.authorization.split("")[1];
         if(token){
                const decoded=jwt.verify(token.process.env.JWT_SECRET);
                const userId=req.body.userId;
                Notes.findByIdAndDelete(userId);
                res.send("Notes deleted successfully");
         }
});


app.get("/get/:userId",(req,res)=>{
       const token =req.headers.authorization.split("")[1];
       if(token){
              const decoded=jwt.verify(token,process.env.JWT_SECRET);
              const userId=req.body.userId;
              Notes.find({userId:userId}).then((notes)=>{
                     res.send(notes);
              });
       }
});

app.get("getall",(req,res)=>{
       const token=req.headers.authorization.split("")[1];
       if(token){
            const decoded=jwt.verify(token,process.env.JWT_SECRET);
            Notes.find().then((notes)=>{
                  res.send(notes);
            })
       }
});


app.listen(5000,()=>{
      console.log("Server is running on the port http://localhost:5000");
})
