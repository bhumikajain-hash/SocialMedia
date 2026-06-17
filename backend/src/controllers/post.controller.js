const postModel = require('../model/post.model')
const {generateCaption} = require('../services/ai.service')

const createPostController = async (req,res) =>{
    const file = req.file

    const base64Image = Buffer.from(file.buffer).toString('base64')

    const caption = await generateCaption(base64Image)
    console.log("Generated Caption:", caption)

    res.status(201).json({
        caption
    })


}


module.exports = {createPostController}