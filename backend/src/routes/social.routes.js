const express = require('express');
const router = express.Router();
const {registerController, loginController} = require('../controllers/social.controller')

router.post('/register', registerController)
router.post('/login', loginController)

module.exports = router;