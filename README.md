# Hon. Apara Keme — Delta State — Patani Campaign Website & AI Assistant

A full-stack campaign website for **Hon. Apara Keme** serving **Delta State — Patani**, featuring an integrated **AI Campaign Assistant Chatbot**, interactive priorities and legislative record filters, Voter Hub, grassroots organizing/volunteer signup, and environment configuration (`.env`, `.env.example`, `.gitignore`).

## Features

- **Campaign Website UI (`public/`)**:
  - Editorial hero with **Join Team Hon. Apara Keme** signup bar (`POST /api/join`)
  - Filterable **Priorities & Legislative Record** cards focused on **Delta State — Patani** (clean energy & local manufacturing, healthcare affordability, anti-corruption oversight, infrastructure & broadband, affordable housing & family support)
  - **Meet Hon. Apara Keme** biography timeline, **Delta State — Patani Voter Hub**, **Press Room** article reader, and **Volunteer Signup** (`POST /api/volunteer`)
- **AI Campaign Assistant Chatbot (`POST /api/chat`)**:
  - Supports **Google Gemini API** (`GEMINI_API_KEY`) and **OpenAI API** (`OPENAI_API_KEY`) out of the box via `.env`
  - Includes a built-in grounded **Campaign Knowledge Engine** fallback so the chatbot works immediately with zero API keys required
  - Safe Markdown rendering, dynamic follow-up suggestion chips, conversation memory (`sessionStorage`), and rate limiting

## Quick Start

1. Copy `.env.example` to `.env` (already created locally) and optionally add your `GEMINI_API_KEY` or `OPENAI_API_KEY`:
   ```bash
   cp .env.example .env
   ```
2. Start the server (Node.js 20+, zero external npm dependencies required):
   ```bash
   npm start
   ```
   Or with auto-reload during development:
   ```bash
   npm run dev
   ```
3. Open `http://localhost:3000` in your browser.
# keme-campaign
