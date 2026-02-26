const User = require('../models/user');
const cloudinary = require('cloudinary').v2
cloudinary.config({
    cloud_name : process.env.CLOUD_NAME,
    api_key : process.env.CLOUD_KEY,
    api_secret : process.env.CLOUD_SECRET,
});

const GenerateuploadSignature = (req,res)=>{
    console.log("generatesignature");
try{
const userId = req.result._id;
if(!userId){
    throw new Error("user not found");
}
const timestamp = Math.round(new Date().getTime()/1000);
const publicId = `user-profile-photo/${userId}/${timestamp}`;
// uploadparams 
const uploadparams = {
    timestamp : timestamp,
    public_id : publicId,
};
// create signature 
const signature = cloudinary.utils.api_sign_request(
    uploadparams,
    process.env.CLOUD_SECRET
);
res.json({
    signature,
    timestamp,
    public_id : publicId,
    api_key : process.env.CLOUD_KEY,
    cloud_name : process.env.CLOUD_NAME,
    upload_url : `https://api.cloudinary.com/v1_1/${process.env.CLOUD_NAME}/image/upload`,
})
}
catch(error){
    res.status(500).json({
        error : error.message,
    })
}
}

const uploadMetaData = async(req,res)=>{
    console.log("uploadData");
    try{
        const {
           cloudinarypublicId,
           secureurl,
        } = req.body;
        const userId = req.result._id;
        if(!userId){
            throw new Error('userId is not present');
        }
        const cloudinaryResource = await cloudinary.api.resource(
            cloudinarypublicId,
            {resource_type : 'image'}
        );
        if(!cloudinaryResource){
            throw new Error("image not found cloudinary");
        }
        const user = await User.findByIdAndUpdate(
            userId,
            {profile_Photo : secureurl,
            profilePhotoPublicId : cloudinarypublicId
            },
            {new : true},
        );
        res.status(200).json({
            msg : "profile prhoto updated successfully",
            user,
        })

    }
    catch(error){
        res.status(500).json({
            error : error.message,
        })
    }
}
const deleteMetaData = async(req,res)=>{
    
    try{
        const userId = req.result._id;
      const user =  await User.findById(userId);
      if(!user?.profilePhotoPublicId){
        throw new Error("No profile photo found");
      }
      await cloudinary.uploader.destroy(user.profilePhotoPublicId,{invalidate : true});
      user.profilePhotoPublicId = "";
      user.profile_Photo = "";
      await user.save();
      res.status(200).json({
        msg : "Photo removed successfully",
        user,
      })
    }
   catch(error){
    res.status(500).json({
        error : error.message,
    })
   }
}
module.exports = {GenerateuploadSignature,uploadMetaData,deleteMetaData};