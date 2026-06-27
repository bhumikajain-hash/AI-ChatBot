const {GoogleGenAI} = require("@google/genai")

const ai = new GoogleGenAI({})

async function generateResponse(chatHistory) {
     const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: chatHistory,
    config: {
      systemInstruction : "You are a helpful assistant. You will be provided with a chat history between a user and an AI assistant. Your task is to generate a helpful and informative response based on the context of the conversation. Please ensure that your response is clear, concise, and relevant to the user's query. Avoid repeating information that has already been provided in the chat history. If the user's query is unclear or ambiguous, ask for clarification in a polite manner.",
    }
  });

  return response.text;
}

module.exports = generateResponse;