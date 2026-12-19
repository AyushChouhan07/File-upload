const Image=require("../models/imageModel");
const cloudinary = require('cloudinary').v2;


//handler function for image on local machine 
exports.imageUploadlocalmachine= async(req,res)=>{
    try{
        // fetch dta img from req
        const fetchdata=req.files.img;
        console.log("filedata-> ",fetchdata);
       
        // create path img need to be store on server
        let path=__dirname+"/files/"+Date.now()+`.${fetchdata.name.split('.')[1]}`;
        //fetchdata.name.split(".").pop().toLowerCase(); also use 
        console.log("path-> ",path);

        //file ko move to in path location
        await  fetchdata.mv(path,(err)=>{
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

//function to check a file type belongs or not 
const isFileTypeSupported=(type,supportedTypes)=>{
    return supportedTypes.includes(type);
};

// function to upload image to cloudinary
const uploadFileToCloudinary= async(file,folder)=>{
    const options={folder,resource_type:"auto"}; // ya assest_folder: bhi a sakta hai
    console.log("Options ->", options);
  return  await cloudinary.uploader.upload(file.tempFilePath,options);
}

// image upload on cloudinary handller function 
exports.imageUploadoncloudinary= async (req,res)=>{
    try{
        //fetchdata
        const {name,email,tags}=req.body;

        //imagefile fetch from files
        console.log(name,tags,email);
        const filefetch=req.files?.imageFile;

          if (!filefetch) {
                return res.status(400).json({
                    success: false,
                    message: "Video file not found"
                });
            }
        console.log("file a gai ->",filefetch);

        //validation
        const supportedTypes=['jpg','jpeg','png'];
        // const fileType= filefetch.name.split('.')[1].toLowercase();
        const fileType= filefetch.name.split('.').pop().toLowerCase();

            if(!isFileTypeSupported(fileType,supportedTypes)){
                return res.status(400).json({
                    success:false,
                    message:"File format not supported"
                });
            }

            //file formate supported hai
            const response = await uploadFileToCloudinary(filefetch,"filedata");
            console.log("cloud data -> ",response);
            console.log("Asset Folder ->", response.asset_folder);
            console.log("Public ID ->", response.public_id);
         
           // db entry save
                const filedatasaveTodb = await Image.create({
                name,
                email,
                tags,
                imageUrl:response.secure_url
            }); 

            res.status(200).json({
                success:true,
                imageurl:response.secure_url,
                message:"Image succesfully uploaded"
            });


    }catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            message:"Somethin went wrong",
        });
    }
};


//handler for imagesizereducer 
//in cloudinary we use quaklity parameter in upload to cloudinary in options we have different vays to reduse or compreess size we see them in projects 
// const uploadFileToCloudinary= async(file,folder,quality)=>{
//     const options={folder,resource_type:"auto"}; // ya assest_folder: bhi a sakta hai
//     if(quality){
//         options.quality=quality;
//     }
//     console.log("Options ->", options);
//   return  await cloudinary.uploader.upload(file.tempFilePath,options);
// }