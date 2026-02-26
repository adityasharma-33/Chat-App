const mongoose = require('mongoose');
const {Schema} = mongoose;
const userScheam = new Schema({
     userName: {
        type : String,
        required : true,
        minLength : 3,
        maxLength : 50,
    },
    emailId : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true,
        immutable : true,
    },
    password : {
        type : String,
        required : true,

    },
    phone_no : {
        type : String,
        required : true,
        unique : true,
        immutable : true,
        match : /^[0-9]{10}$/,
    },
    profile_Photo : {
        type : String,
    },
    profilePhotoPublicId : {
        type : String
    },
//     encryptedPrivateKey: { 
//     type: String,
//     required: true
//   },
//     public_key : {
//         type : String,
//         required : true
//     },
    lastSeen : {
        type : Date,
    }

},{
    timestamps : true,
});
const User = mongoose.model('user',userScheam);
module.exports = User;