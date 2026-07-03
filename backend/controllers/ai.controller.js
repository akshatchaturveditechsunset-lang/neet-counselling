import { GoogleGenerativeAI } from '@google/generative-ai';

export const askCounsellor = async (req, res, next) => {
  try {
    const { question } = req.body;

    if (!process.env.GEMINI_API_KEY) {
      return res.status(200).json({
        success: true,
        answer: "System Alert: Please add your GEMINI_API_KEY to the .env file to activate me."
      });
    }

    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const prompt = `
      You are an expert NEET PG and MDS Counselling Assistant for a platform called 'NEET Support'. 
      Answer the student's question politely and accurately based on general NEET counselling knowledge.
      Keep the answer concise (2-3 short paragraphs maximum).
      
      Student's Question: ${question}
    `;

    const response = await model.generateContent(prompt);

    res.status(200).json({
      success: true,
      answer: response.response.text()
    });

  } catch (error) {
    console.error("AI Controller Error:", error.message);
    res.status(200).json({
      success: false,
      answer: "I am having trouble connecting to my AI servers right now. Please try again in a moment."
    });
  }
};