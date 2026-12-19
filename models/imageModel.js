const mongoose=require("mongoose");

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

module.exports=mongoose.model("IMAGE",imageschema);