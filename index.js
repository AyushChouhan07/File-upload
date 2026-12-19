//app create
const express=require('express');
const app=express();

//port find out
require('dotenv').config();
const PORT=process.env.PORT || 3000

//middleware ad karna hai
app.use(express.json());

//file upload as like multer setup using require for data ko media server pe upload loca storage me 
const imgupload=require("express-fileupload");
app.use(imgupload({useTempFiles: true,
                tempFileDir: "/tmp/"
                    }));
//db connect
const dbconnect=require("./config/db");
dbconnect();
//cloud se connect
const { cloudinaryConnect } = require('./config/cloudinary');
cloudinaryConnect();

//api rote mount 
const imgroute =require("./routes/image-Route");
app.use("/api/v1",imgroute);

//activate server
app.listen(PORT,(req,res)=>{
    console.log("server started at 4000");
});