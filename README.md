# GameArea

GameArea is a React + Vite collection of five mini experiences: Speed of Love, Hidden Secrets, Falling Affection, Cute Quiz, and Talk to Me.

## Frontend setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env` and set `VITE_CHAT_API_URL` to your chat API endpoint.
3. Start the frontend: `npm run dev`

For local development, the chat API URL should normally be `http://localhost:5000/api/chat`.

## Chat server setup

1. Open the `server` folder: `cd server`
2. Install server dependencies: `npm install`
3. Copy `server/.env.example` to `server/.env`.
4. Add your Groq API key as `GROQ_API_KEY`. Keep this key on the server only; never add it to a `VITE_` variable or commit the `.env` file.
5. Start the server: `npm run dev` (or `npm start`).

The chat endpoint is `POST /api/chat`. It accepts a `message` and recent `history` so replies can use the current conversation context.

## Quiz response sheet

After completing Cute Quiz, the participant can review all selected answers, print or save the response sheet as a PDF, and open a WhatsApp chat with a prefilled response summary. The participant must confirm sending inside WhatsApp.

## Deployment notes

Deploy the frontend and chat server separately. Set `VITE_CHAT_API_URL` to the deployed chat server's `/api/chat` endpoint before building the frontend. Set `GROQ_API_KEY` as a secret environment variable on the chat-server host, then redeploy the chat server. Do not expose the Groq key in frontend code.
