const postModel = require('../model/post.model')
const {generateCaption} = require('../services/ai.service')
const uploadfile = require('../services/storage.service')

const createPostController = async (req,res) =>{
    const file = req.file
    console.log("Received file:", file);
    if (!file) {
        return res.status(400).json({ message: "No file received by controller" });
    }

  try {
        const base64Image = Buffer.from(file.buffer).toString('base64');
        
        // Wrap the AI call in a try-catch to handle the 503 error
        const result = await uploadfile(file);
        console.log("Calling AI service...");
        const caption = await generateCaption(base64Image);
        console.log("AI returned:", caption);

        const newPost = await postModel.create({
            caption: caption,
            image: result.url,
            user: req.user_id
        })

        res.status(201).json({ 
            message: "Post created Successfully",
            newPost
        });
        
    } catch (error) {
        console.error("AI Service Error:", error.message);
        
        // Send a user-friendly message
        if (error.status === 503) {
            return res.status(503).json({ message: "AI caption service is busy, please try again in a moment." });
        }
        
        res.status(500).json({ message: "Internal server error" });
    }


}


module.exports = {createPostController}