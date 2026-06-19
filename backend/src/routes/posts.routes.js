const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const userModel = require('../model/user.model')
const socialmiddleware = require('../middlewares/social.middleware')
const multer = require('multer');
const { createPostController } = require('../controllers/post.controller')

const upload = multer({storage: multer.memoryStorage()})

router.post('/',  upload.single('image'),  socialmiddleware, createPostController)


module.exports = router;