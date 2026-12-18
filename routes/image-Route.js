const express=require('express');
const router=express.Router();

//handle require from controller
const {imageUpload}=require("../controllers/imageUploadctrl");

//api route
router.post("/imageUpload",imageUpload);

module.exports=router;