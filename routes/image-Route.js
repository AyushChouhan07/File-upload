const express=require('express');
const router=express.Router();

//handle require from controller
const {imageUploadlocalmachine,imageUploadoncloudinary}=require("../controllers/imageUploadctrl");
const {videoUploadoncloudinary}=require("../controllers/videouploadctrl");
//api route
router.post("/imageUploadonlocalserver",imageUploadlocalmachine);
router.post("/imageUploadoncloudinary",imageUploadoncloudinary);
router.post("/videoUploadoncloudinary",videoUploadoncloudinary);
module.exports=router;