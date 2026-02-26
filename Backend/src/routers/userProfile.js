const express = require('express');
const UserPicture = express.Router();
const userMiddleware = require('../middleware/userMiddleware');
const {GenerateuploadSignature,uploadMetaData,deleteMetaData} = require('../controllers/userProfilePhoto');

UserPicture.get('/generateSignature',userMiddleware,GenerateuploadSignature);
UserPicture.post('/save',userMiddleware,uploadMetaData);
UserPicture.delete('/delete',userMiddleware,deleteMetaData);
module.exports = UserPicture;
