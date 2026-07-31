const mongoose=require("mongoose");

const user=new mongoose.Schema({
    name:String,
    dept:String
});

module.exports=mongoose.model("Profile",user);