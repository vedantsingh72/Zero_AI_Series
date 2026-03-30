import express from "express";
import cors from "cors";
import {users,Notes} from "./models.js";
import jwt from "jsonwebtoken";
import authMiddleware from "./authmiddleware.js";
import dotenv from "dotenv";
dotenv.config();
import bcrypt from "bcrypt";


const app=express();

app.use(cors());
app.use(express.json());


app.get("/",(req,res)=>{
       res.send("Hello World");
})


app.post("/register",async(req,res)=>{
       const a=req.body.username;
       const b=req.body.password;

       const existinguser = users.findOne({
              username: a,
              //database mein passwordd hashed hain , usko kaise match karoge.
       });

       if(existinguser){
              res.status(400).send("User already exists");
       }
       else{
               const hashedpassword=bcrypt.hashSync(b,10);
               const newuser= new users({
                      username:a,
                      password:hashedpassword,  
               });
                await newuser.save();
                res.status(200).send("User registered successsfully");
       }

});

app.post("/login", async(req,res)=>{
     const a=req.body.username;
     const b=req.body.password;

      const existinguser = await users.findOne({
             username:a,
      });

      if(existinguser){
            const token=jwt.sign({
                      username:existinguser.username,
                      _userid: existinguser._id,
            }, process.env.JWT_SECRET,{expiresIn:"1h"});
             res.status(200).json({token});
      }
      else{
             res.status(400).send("Invalid username or password");
      }
});


app.post("/create",(authMiddleware),async (req,res)=>{
          const t=req.body.title;
          const d=req.body.description;
          const userid=req._userid;
          const newnotes = new Notes({
                title:t,
                description:d,
                userId: userid,
          });
          await newnotes.save();
          res.status(200).send("Notes created successfully");

})

app.get("/getnotes", (authMiddleware),async(req,res)=>{
         const userid=req._userid;
         const notes=await Notes.find({
              userid:userid,
         });
         res.status(200).json(notes);     
})

app.delete("/delete/:id", (authMiddleware),async(req,res)=>{
       const id=req.params.id;
       await Notes.findOneAndDelete({
               _id:id,
       });
       res.status(200).send("Notes delted successfully");
})

//delete karte time parameter mein notes ki id pass karni hain , taaki wo id  ke basis par notes ko delete kar sake.


app.put("update/:id",async (req,res)=>{
         const id=req.params.id;
         const t=req.body.title;
         const d=req.body.description;
         const userid=req._userid;
         await Notes.findOneAndUpdate({
               _id:id,
         });
         res.status(200).send("Notes updated successfully");

})





app.listen(5000,()=>{
      console.log("Server is running on the port http://localhost:5000");
})


