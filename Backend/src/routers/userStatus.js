const express = require('express');
const statusRouter = express.Router();
const status = require('../controllers/userStatus');
const userMiddleware = require('../middleware/userMiddleware');

statusRouter.get("/online-offline-status",userMiddleware,status);

module.exports = statusRouter;
