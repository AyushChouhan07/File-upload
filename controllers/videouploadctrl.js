const Video=require("../models/imageModel");
const cloudinary = require('cloudinary').v2;

//video upload handler
//function to check a file type belongs or not 
const isFileTypeSupported=(type,supportedTypes)=>{
    return supportedTypes.includes(type);
};

// function to upload video to cloudinary
const uploadFileToCloudinary= async(file,folder)=>{
    const options={folder,resource_type:"auto"}; // ya assest_folder: bhi a sakta hai
    console.log("Options ->", options);
  return  await cloudinary.uploader.upload(file.tempFilePath,options);
}

// video upload on cloudinary handller function 
exports.videoUploadoncloudinary= async (req,res)=>{
    try{
        //fetchdata
        const {name,email,tags}=req.body;

        //videofile fetch from files
        console.log(name,tags,email);
        const filefetch=req.files?.videoFile;

          if (!filefetch) {
                return res.status(400).json({
                    success: false,
                    message: "Video file not found"
                });
            }
        console.log("file a gai ->",filefetch);

        //validation
        const supportedTypes=['mp4','mov'];
        // const fileType= filefetch.name.split('.')[1].toLowercase();
        const fileType= filefetch.name.split('.').pop().toLowerCase();
    

            // 10 MB limit
            const MAX_SIZE = 10 * 1024 * 1024;

            if (filefetch.size > MAX_SIZE) {
                return res.status(400).json({
                    success: false,
                    message: `Video size must be less than or equal to ${MAX_SIZE}-> 10 MB`
                });
            }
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
                const filedatasaveTodb = await Video.create({
                name,
                email,
                tags,
                videoUrl:response.secure_url
            }); 

            res.status(200).json({
                success:true,
                videourl:response.secure_url,
                message:"video succesfully uploaded"
            });


    }catch(err){
        console.error(err);
        res.status(500).json({
            success:false,
            message:"Somethin went wrong",
        });

    }


}