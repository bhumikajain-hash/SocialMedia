const { toFile } = require('@imagekit/nodejs');
const  ImageKit  = require('@imagekit/nodejs');
const mongoose= require('mongoose');

// @ts-ignore
const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT,
});

async function uploadfile(file) {
    try {
        if (!file || !file.buffer) {
            throw new Error("No file buffer found. Make sure Multer is set to memoryStorage.");
        }

        console.log("Preparing file for upload...");

        // Note:tofile ka use karna compulsory hai kyunki imagekit ko file object chahiye hota hai jisme buffer aur filename dono ho, toFile ye kaam karta hai ki multer se aayi hui file ko imagekit ke liye compatible file object main convert kar deta hai, aur kyunki ye async function hai to humein await ka use karna padega 
        const result = await imagekit.files.upload({
            file: await toFile(file.buffer, file.originalname),
            fileName: (new mongoose.Types.ObjectId()).toString() + "_" + file.originalname, // Unique filename using MongoDB ObjectId
            folder: "social_media_images",
            useUniqueFileName: true
        });
        // const result = await imagekit.upload({
        // file: file.buffer, // Remove the "await toFile(...)" part
        // fileName: `${(new mongoose.Types.ObjectId()).toString()}_${file.originalname}`,
        // folder: "social_media_images"
        // });

        console.log("Upload Success!");
        return result; // This returns the ImageKit data back to your route

    } catch (err) {
        console.error("ImageKit Error:", err.message);
        throw err; // This tells your route that the upload failed
    }
}

module.exports = uploadfile;

