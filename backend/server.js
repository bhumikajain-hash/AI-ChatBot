require("dotenv").config()
const app= require("./src/app")
const {Server} = require("socket.io")
const {createServer} = require("http")
const generateResponse = require("./src/services/ai.service")

const httpServer = createServer(app);
const io = new Server(httpServer, { cors:{
  origin: "http://localhost:5173",
} });
//creating short term memory using chatHistory array to store the conversation history between the user and the AI model. This will help in maintaining context for generating more relevant responses.
const chatHistory = []
io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });

  socket.on("ai-message", async(data)=>{
    console.log("Message received:", data);
    chatHistory.push({
      role: "user",
      parts: [{text: data}]
    })

    try{

      const response= await generateResponse(chatHistory);
      console.log("Response generated:", response);
  
      chatHistory.push({
        role: "model",
        parts: [{text: response}]
      })
  
      socket.emit("ai-message-response", {response});
      console.log("response sent to client")
    } catch (error) {
      console.error("Error generating AI response:", error);
      socket.emit("error", { message: "Failed to generate AI response" });
    }
  })
});


httpServer.listen(3000, ()=>{
    console.log("Server is running on port 3000")
})