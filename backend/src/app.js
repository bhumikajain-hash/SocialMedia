const express = require('express')
const router = require('./routes/social.routes')
const cookieParser = require('cookie-parser')

const app = express()

app.use(express.json())
app.use(cookieParser())
app.use('/user', router)

module.exports = app