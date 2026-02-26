const express = require('express');
const ActvityRouter = express.Router();
const userMiddleware = require('../middleware/userMiddleware');
const {Getmessage,GetallUser, LastmsgUser,singleUser,unseenmsg} = require('../controllers/userActivity')

ActvityRouter.get('/message/:conversationId',userMiddleware,Getmessage);
ActvityRouter.get('/allUser',userMiddleware,GetallUser);
ActvityRouter.get('/lastmsguser/:id',userMiddleware,LastmsgUser);
ActvityRouter.get('/singleuser/:id',userMiddleware,singleUser);
ActvityRouter.get('/unseenmsg/:roomId',userMiddleware,unseenmsg)

module.exports = ActvityRouter;