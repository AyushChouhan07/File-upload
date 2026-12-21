const mongoose = require("mongoose");
const nodemailer = require('nodemailer');

const imageschema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    imageUrl:{
        type:String
    },
    videoUrl:{
          type: String
    },

    tags:{
        type:String
    },
    email:{
        type:String
    }
});

//post middleware before model exports for image  and video both 
imageschema.post("save",async function(doc){
    try{
        console.log("DOC",doc);
        // transporter create to send mail using node mailer
        // shift this configiration undewr config folder
        let transporter = nodemailer.createTransport({
            host:process.env.MAIL_HOST,
            auth:{
                user:process.env.MAIL_USER,
                pass:process.env.MAIL_PASSWORD
            }
        });

        //send mail
        let info = await transporter.sendMail({
            from:`By Ayush`,
            to:doc.email,
            subject:"new file uploaded on cloudinary",
            html: `h2>Hello Jee</h2>
                    <p>File Uploaded Successfully</p>
                   <a href="${doc.imageUrl}">View File</a>`
        })
        console.log("INFO ",info);

    }catch(err){
        console.error(err);
        return res.status(500).json({
            success:false,
            message:err.message
        })
    }

})

module.exports=mongoose.model("IMAGE",imageschema);