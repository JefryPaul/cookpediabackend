const mongoose=require("mongoose")
const connectString=process.env.DATABASE
mongoose.connect(connectString).then(res=>{
    console.log("mongo connected successfully");
    
}).catch(err=>{
    console.log("error due to : ",err);
    
})