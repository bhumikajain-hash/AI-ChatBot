# Aura-B: AI Chatbot Assistant

Aura-B is a modern, minimalist AI-powered chat application designed for seamless interaction. Built with a focus on clean UI/UX, it utilizes the Gemini API to provide intelligent, context-aware responses in a responsive web interface.

## 🚀 Key Features
*   **Minimalist Interface**: A "clean slate" design that puts the focus entirely on the conversation.
*   **Context-Aware**: Maintains conversation flow between the user and the AI.
*   **Proactive Error Handling**: Gracefully informs users when API limits are reached.
*   **Modern Tech Stack**: Built with React, Tailwind CSS, Socket.io, and Node.js.

## 🛠 Tech Stack
*   **Frontend**: React, Tailwind CSS, Vite.
*   **Backend**: Node.js, Express, Socket.io.
*   **AI Integration**: Google Gemini API.
*   **Package Manager**: `pnpm`.

## ⚙️ Getting Started

### Prerequisites
*   Ensure [pnpm](https://pnpm.io/) is installed on your machine.
*   Get your [Google Gemini API Key](https://aistudio.google.com/).

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone (https://github.com/bhumikajain-hash/AI-ChatBot.git)
   cd AICHATBOT

2. **Setup Backend**
    cd backend
    pnpm install
    # Create a .env file and add your API key:
    # GEMINI_API_KEY=your_actual_key_here
    pnpm run dev

3. **Setup Frontend**
    cd ../frontend
    pnpm install
    pnpm run dev