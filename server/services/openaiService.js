const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

exports.analyzeClause = async (clauseText) => {
    try {
        const prompt = `
      You are a legal expert. Analyze the following contract clause.
      Provide:
      1. A plain English explanation (max 2 sentences).
      2. A risk level (Low, Medium, High).
      3. A risk score (0-100).
      4. Better alternative language if the clause is risky or unclear.
      
      Clause: "${clauseText}"
      
      Respond in JSON format:
      {
        "explanation": "...",
        "riskLevel": "...",
        "riskScore": 0,
        "alternativeLanguage": "..."
      }
    `;

        const completion = await openai.chat.completions.create({
            messages: [{ role: "system", content: "You are a helpful legal assistant." }, { role: "user", content: prompt }],
            model: "gpt-4",
            response_format: { type: "json_object" },
        });

        return JSON.parse(completion.choices[0].message.content);
    } catch (error) {
        console.error("OpenAI API Error:", error);
        throw new Error("Failed to analyze clause");
    }
};
