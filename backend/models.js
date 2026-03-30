import mongoose from "mongoose";
const MONGO_URL=process.env.MONGO_URL;
mongoose.connect(MONGO_URL).then(()=>{
       console.log("COnnecteed to database successfully");
});

const UserSchema =new mongoose.Schema({
       username:{
           type:String,
           required:true,
       },

       password:{
           type: String,
           required:true,
       },

}, {timestamps:true});


const NotesSchema = new mongoose.Schema({
       title:{
          type:String,
          required:true,
       },
       description:{
          type:String,
          required:true,
       },
       userId:{
           type:mongoose.Schema.Types.ObjectId,
           ref:"users",
           required:true,
       },
},{timestamps:true});
       
  const users=mongoose.model("users",UserSchema);
  const Notes=mongoose.model("notes",NotesSchema);

  export default {users,Notes};

  //users mein default userid hoti hain aur notes mein bhi default notesid hoti hain aur notes mein jo Userid hain , wo user ke userid se linked hain.