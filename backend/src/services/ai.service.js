
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
});


async function generateCaption(base64ImageFile) {
    const contents = [
  {
    inlineData: {
      mimeType: "image/jpeg",
      data: base64ImageFile,
    },
  },
  { text: "Caption this image." },
  
];

const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: contents,
  config:{
    systemInstruction: `You are a creative social media manager. 
  Given an image, generate a short, single line , engaging caption suitable for a post.
  Should give me an aesthetic vibe 
  use as few words as possible 
  - Do NOT describe the image literally (no "a woman wearing a blazer").
  - Instead, use a relatable tone, include 2-3 relevant hashtags, and add 1-2 appropriate emojis.
  - Focus on the vibe, emotion, or story behind the image.`
  }
  
});
return response.text;
}


module.exports = {generateCaption}