require("dotenv").config();
const express=require("express");
const mongoose=require("mongoose");
const cors=require("cors");
const Profile=require("./models/userProfile");
const app=express();


app.listen(5000,()=>{
    console.log("Server is running on port 5000");
});

app.use(express.json());
app.use(cors());

mongoose
    .connect(process.env.mongodb_url)
    .then(()=>{
        console.log("MongoDB Connected Successfully");
    })
    .catch(err=>console.log(err));

app.post('/register',async (req,res)=>{
    try{
    const user=new Profile(req.body);
    await user.save();
    
    res.json({
        "message":"stored sucess"
    })
}

catch(err){
    res.json({
        "message":err.message
    })
}

});

app.get('/register',async(req,res)=>{
    const data = await Profile.find();
    res.json(data)
});

app.put('/register/:id', async (req, res) => {
    try {
        await Profile.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: "updated success" });
    } catch (err) {
        res.json({ message: err.message });
    }
});

app.delete('/register/:id', async (req, res) => {
    try {
        await Profile.findByIdAndDelete(req.params.id);
        res.json({ message: "deleted success" });
    } catch (err) {
        res.json({ message: err.message });
    }
});