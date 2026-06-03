import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import Groq from "groq-sdk";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

app.post("/ask", async (req, res) => {
  try {
    const { question, subject, mode } = req.body;

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: `
You are an expert JEE ${subject} tutor.

Current Mode: ${mode}

LEARN = Detailed teaching
QUIZ = Ask questions only
REVISION = Short notes
PYQ = Generate JEE questions
`,
        },
        {
          role: "user",
          content: question,
        },
      ],
      model: "llama-3.3-70b-versatile",
    });

    res.json({
      answer: completion.choices[0].message.content,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      answer: "❌ Error talking to Groq AI.",
    });
  }
});

app.listen(3001, () => {
  console.log("🚀 Server running on port 3001");
});