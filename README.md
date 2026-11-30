# BuildMate
Voice-first guide for beginner students. Speak an idea (Telugu or English), get plain-language explanations (API, MCP, cloud, Docker...) and an ordered project plan. If speech is unclear it says "I cannot hear you" or asks you to confirm what it heard.

## Run
    docker compose up --build
Open http://localhost:3000 (use Chrome/Edge for the mic). No keys needed. Optionally set `ANTHROPIC_API_KEY` (see `.env.example`) for LLM answers.

## Notes
- Speech uses the browser Web Speech API (te-IN / en-IN); typing is a fallback.
- Offline guide engine in `engine.js`; optional LLM in `server.js`.
