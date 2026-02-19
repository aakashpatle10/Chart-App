import express from 'express';
import dotenv from 'dotenv';
import Groq from 'groq-sdk';
import cors from 'cors';


dotenv.config();

const app = express();
app.use(cors());

app.use(express.json());



const groq = new Groq({
    apiKey: process.env.KEY,
});
const getGroqChatCompletion = async (question) => {
  return groq.chat.completions.create({
    messages: [
      {
        role: "user",
        content: question,
      }
    ],
    model: "openai/gpt-oss-20b",
  });
};
    
app.post('/ask', async(req, res) => {

    const {question} = req.body;
    const data = await getGroqChatCompletion(question);
    const response = data.choices[0]?.message?.content || "No response generated";

    res.send({
        status:"true",
        message: "Hello from the server!",
        response
    });
});
     

export default app;