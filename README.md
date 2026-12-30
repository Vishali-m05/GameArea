# 🎮 GameArea

### A Collection of Interactive Games, Quizzes & AI-Powered Conversations

**GameArea** is a fun, interactive and responsive web application that brings together five entertaining experiences in one place. It combines mini-games, interactive quizzes and an AI-powered flirty chatbot with a modern interface designed for both desktop and mobile users.

<p align="center">
  <a href="https://game-area-b4c06oq55-vishali-m05s-projects.vercel.app/">
    <strong>🌐 Visit the Live Website</strong>
  </a>
</p>

<p align="center">
  <a href="https://github.com/Vishali-m05/GameArea">GitHub Repository</a> ·
  <a href="https://game-area-b4c06oq55-vishali-m05s-projects.vercel.app/">Live Demo</a>
</p>

---

## ✨ About the Project

GameArea was created to bring multiple small interactive experiences together into a single website rather than requiring users to visit different applications.

The website focuses on entertainment, creativity, interactive user experiences and responsive design.

Whether you want to play a mini-game, answer a fun quiz or have a playful conversation with an AI chatbot, GameArea provides everything in one place.

## 🎯 Features

### 1. Speed of Love
An interactive mini-game designed to provide a fun and engaging experience.

### 2. Hidden Secrets
A playful interactive experience where users can explore hidden surprises.

### 3. Falling Affection
An animated and interactive experience with a romantic theme.

### 4. Cute Quiz
An interactive quiz where users can answer questions and review their responses.

**Quiz features:**
- Interactive questions and answer selection.
- Review of selected answers.
- Quiz response sheet.
- Print or save the response sheet as PDF.
- WhatsApp sharing with a prefilled response summary.

Users can review the message and confirm sending through WhatsApp.

### 5. Talk To Me – AI Chatbot
An AI-powered conversational chatbot designed for playful, romantic and flirty interactions.

**Chatbot features:**
- Natural conversational responses.
- Playful and romantic personality.
- Context-aware replies using recent conversation history.
- Dynamic AI-generated responses through the Groq API.
- Interactive chat interface with typing feedback.

### Additional Experience
- Responsive layouts for desktop and mobile screens.
- Smooth transitions and animations.
- Navigation controls for moving between pages.
- Back and Home navigation buttons.
- Mobile edge-swipe navigation support.

---

## 🛠️ Technologies Used

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | Building reusable UI components |
| JavaScript (ES Modules) | Application logic and interactivity |
| Vite 8 | Development server and production build |
| HTML5 | Website structure |
| CSS3 | Styling, layouts and responsive design |
| React Router DOM 7 | Page routing and navigation |
| Framer Motion | Animations and transitions |
| Three.js | 3D graphics capabilities |
| React Three Fiber | Three.js integration with React |
| React Three Drei | Reusable helpers for 3D scenes |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | Backend server and API routes |
| Groq SDK | Connecting the chatbot to Groq |
| OpenAI GPT-OSS 20B (via Groq) | AI-generated conversational responses |
| CORS | Handling cross-origin requests |
| dotenv | Managing environment variables |

### Deployment & Development Tools

| Tool | Purpose |
|---|---|
| Git | Version control |
| GitHub | Source code hosting |
| Vercel | Frontend deployment |
| Render | Backend hosting (for the self-hosting setup described below) |
| Visual Studio Code | Development environment |
| npm | Package management |

---

## 🏗️ Project Architecture

GameArea uses a separate frontend and backend architecture.

```text
GameArea/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── NavigationControls.jsx
│   │   └── ...
│   │
│   ├── pages/
│   │   ├── CuteQuiz.jsx
│   │   ├── FallingAffection.jsx
│   │   ├── HiddenSecrets.jsx
│   │   ├── TalkToMe.jsx
│   │   └── ...
│   │
│   ├── App.jsx
│   ├── index.css
│   └── ...
│
├── server/
│   ├── ai/
│   │   └── groq.js
│   │
│   ├── routes/
│   │   └── chat.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### How the chatbot works

1. The user enters a message in the Talk To Me interface.
2. React sends the message and recent conversation history to the backend.
3. Express receives the request through the `/api/chat` endpoint.
4. The backend sends the conversation to Groq.
5. The selected AI model generates a response.
6. The backend returns the response to the frontend.
7. React displays the response in the chat interface.

**API endpoint:**

```http
POST /api/chat
```

The API uses the backend's Groq API key. The key is never supposed to be exposed in frontend code.

---

## 🌐 Access the Website

You can use GameArea directly without installing anything.

**Live Website:**

https://game-area-b4c06oq55-vishali-m05s-projects.vercel.app/

The application is accessible through a modern web browser on supported desktop and mobile devices.

---

## 💻 Run GameArea Locally

If you want to download the source code and run the project on your computer, follow these instructions.

### Prerequisites

Install the following software:

- [Node.js (LTS)](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/)
- A modern web browser such as Google Chrome.

Verify your installations:

```bash
node -v
npm -v
git --version
```

### Step 1: Clone the repository

```bash
git clone https://github.com/Vishali-m05/GameArea.git
```

Navigate into the project:

```bash
cd GameArea
```

### Step 2: Install frontend dependencies

```bash
npm install
```

### Step 3: Configure the frontend environment

Create a `.env` file in the root GameArea directory.

Add:

```env
VITE_CHAT_API_URL=http://localhost:5000/api/chat
```

This connects the frontend to your locally running backend.

### Step 4: Configure the backend

Navigate into the server directory:

```bash
cd server
```

Install backend dependencies:

```bash
npm install
```

Create a `.env` file inside the `server` directory.

You can copy the example file:

**Windows Command Prompt:**

```cmd
copy .env.example .env
```

Add your own Groq API key to `server/.env`:

```env
GROQ_API_KEY=your_groq_api_key
```

Get your API key from:

https://console.groq.com/keys

Keep your actual API key private. Never commit your `.env` file to GitHub.

### Step 5: Start the backend

While inside the `server` directory:

```bash
npm run dev
```

Alternatively:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

### Step 6: Start the frontend

Open a second terminal in the main GameArea directory.

Run:

```bash
npm run dev
```

Vite will provide a local development URL, usually:

```text
http://localhost:5173
```

Open that address in your browser.

**Important:** Both the frontend and backend terminals must remain running while testing the local AI chatbot.

---

## 🚀 Deploy Your Own GameArea

GameArea has two separately deployable parts:

- Frontend: Vercel
- Backend: A Node.js hosting platform such as Render.

You can also use other hosting providers that support React/Vite and Node.js applications.

### Part A: Push the project to GitHub

Create your own GitHub repository or fork this repository.

From the GameArea directory:

```bash
git add .
git commit -m "Deploy GameArea"
git push origin main
```

Make sure `.env` and `server/.env` are excluded through `.gitignore`.

### Part B: Deploy the backend

1. Create an account at [Render](https://render.com/).
2. Create a new Web Service.
3. Connect your GitHub repository.
4. Configure the service:

| Setting | Value |
|---|---|
| Runtime | Node |
| Root Directory | `server` |
| Build Command | `npm install` |
| Start Command | `npm start` |

5. Open the Environment Variables section.
6. Add:

```env
GROQ_API_KEY=your_groq_api_key
```

7. Deploy the service.

After deployment, your backend will have a public URL.

For example:

```text
https://your-backend-name.onrender.com
```

Test its root endpoint:

```text
https://your-backend-name.onrender.com/
```

It should return:

```text
GameArea chat server is running.
```

Your chatbot endpoint will be:

```text
https://your-backend-name.onrender.com/api/chat
```

### Part C: Deploy the frontend

1. Open [Vercel](https://vercel.com/).
2. Import your GitHub repository.
3. Configure the frontend:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Root Directory | `./` |
| Build Command | `npm run build` |
| Output Directory | `dist` |

4. Add this environment variable in Vercel:

```env
VITE_CHAT_API_URL=https://your-backend-name.onrender.com/api/chat
```

Replace the example URL with your actual backend URL.

5. Deploy the frontend.

If you change the frontend environment variable, trigger a new frontend deployment so the new value is included in the production build.

Your website should now be accessible through the Vercel deployment URL.

**Deployment security:** Keep `GROQ_API_KEY` exclusively in your backend hosting provider's secret environment variables. Never expose it through a frontend `VITE_` variable.

---

## 🔒 Environment Variables

The project uses separate environment variables for the frontend and backend.

| Variable | Location | Purpose |
|---|---|---|
| `VITE_CHAT_API_URL` | Frontend `.env` / Vercel | Backend chat endpoint |
| `GROQ_API_KEY` | `server/.env` / Render | Authenticate with Groq |

Example local structure:

```text
GameArea/
│
├── .env
│
└── server/
    ├── .env
    └── .env.example
```

Never upload actual secrets to GitHub.

---

## 📦 Useful Commands

| Command | Purpose |
|---|---|
| `npm install` | Install frontend dependencies |
| `npm run dev` | Start frontend development server |
| `npm run build` | Build frontend for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |
| `cd server` | Enter backend directory |
| `npm install` | Install backend dependencies |
| `npm run dev` | Start backend in watch mode |
| `npm start` | Start backend normally |

---

## 🤝 Contributing

Contributions and suggestions are welcome!

If you want to improve GameArea:

1. Fork the repository.
2. Create a new branch.
3. Make your changes.
4. Test your changes locally.
5. Submit a Pull Request.

---

## 👩‍💻 Project Information

**Project:** GameArea  
**Category:** Interactive Web Application  
**Frontend:** React + Vite  
**Backend:** Node.js + Express  
**AI Integration:** Groq API  
**Frontend Hosting:** Vercel  

**Repository:** https://github.com/Vishali-m05/GameArea

**Live Demo:** https://game-area-b4c06oq55-vishali-m05s-projects.vercel.app/

---

## 💖 A Final Note

GameArea is built to make everyday browsing a little more interactive, entertaining and enjoyable.

Explore the games, take the quiz, discover the surprises and don't forget to say hello to the chatbot!

**Have fun exploring GameArea! 🎮💕**
