const Image=require("../models/imageModel");

//handler function
exports.imageUpload= async(req,res)=>{
    try{
        // fetch dta img from req
        const fetchdata=req.files.img;
        console.log("filedata-> ",fetchdata);
       
        // create path img need to be store on server
        let path=__dirname+"/files/"+Date.now()+`.${fetchdata.name.split('.')[1]}`;
        console.log("path-> ",path);

        //file ko move to in path location
        fetchdata.mv(path,(err)=>{
            console.log(err);
        });

        // create succesfull response
        res.status(200).json({
            success:true,
            message:`local img uploaded succesfully`
        })


    }catch(err){
        console.log(err);
    }
}