# Dream Frame — AI Image Generator

> Dream. Describe. Develop.

A full-stack AI image generation application built with React, Express.js, and Cloudflare Workers AI.

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite, Axios, Plain CSS  |
| Backend   | Node.js, Express.js               |
| AI        | Cloudflare Workers AI             |

---

## Folder Structure

```
dream-frame/
├── client/                     # React frontend (Vite)
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── Navbar.jsx
│       │   ├── Hero.jsx
│       │   ├── PromptInput.jsx
│       │   ├── ExamplePrompts.jsx
│       │   ├── LoadingState.jsx
│       │   ├── ErrorMessage.jsx
│       │   ├── ResultCard.jsx
│       │   └── Footer.jsx
│       ├── pages/
│       │   └── Home.jsx
│       ├── services/
│       │   └── imageAPI.js
│       └── styles/
│           └── main.css
│
└── server/                     # Express backend
    ├── server.js
    ├── package.json
    ├── .env.example
    ├── controllers/
    │   └── imageController.js
    ├── routes/
    │   └── imageRoutes.js
    └── services/
        └── imageService.js
```

---

## Setup & Installation

### Prerequisites

- Cloudflare account
- Cloudflare Workers AI API Token

---

### 1. Backend Setup

```bash
cd dream-frame/server

# Install dependencies
npm install

# Create your .env file
cp .env.example .env
```

Open `server/.env` and add your OpenAI API key:

```env
CLOUDFLARE_API_TOKEN=your_api_token
CLOUDFLARE_ACCOUNT_ID=your_account_id
PORT=5000
```

Start the backend:

```bash
# Development (auto-restarts on changes)
npm run dev

# Production
npm start
```

The API runs at: `http://localhost:5000`

---

### 2. Frontend Setup

```bash
cd dream-frame/client

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app opens at: `http://localhost:5173`

> The Vite dev server proxies `/api` requests to `localhost:5000` automatically.
> You do NOT need to set any API URLs in the frontend.

---

## API Reference

### `POST /api/generate-image`

**Request body:**
```json
{
  "prompt": "A fantasy castle floating above the clouds"
}
```

**Success response (200):**
```json
{
  "success": true,
  "imageUrl": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAA..."
}
```

**Error response (400 / 500):**
```json
{
  "success": false,
  "message": "Please enter a prompt."
}
```

---

## Features

- **Prompt input** — textarea with character counter (1000 char limit)
- **Keyboard shortcut** — Ctrl+Enter / Cmd+Enter to generate
- **Example prompts** — 6 clickable cards that fill the textarea
- **Loading state** — spinner with estimated wait time
- **Image result** — full-size preview with prompt overlay badge
- **Download** — saves image directly to your device
- **Generate Another** — clears result to start over
- **Error handling** — friendly messages for all failure modes
- **Responsive** — works on mobile, tablet, and desktop

---

## Design System

| Token           | Value     |
|-----------------|-----------|
| Deep Wine       | `#800021` |
| Primary Burgundy| `#881144` |
| Secondary Rose  | `#A24366` |
| Accent          | `#C24366` |
| Background      | `#F8F4F5` |
| Text            | `#2B1A20` |

Typography: **Cormorant Garamond** (display) + **Inter** (body)

Aesthetic: Matte finish — no glass/sheen effects on primary surfaces, low-spread shadows, flat buttons with gradient fill.

---

## Deployment

### Frontend → Vercel or Netlify

```bash
cd client
npm run build
# Upload the dist/ folder
```

Set the environment/proxy so `/api` points to your live backend URL.

### Backend → Render or Railway

1. Push `server/` to a GitHub repo
2. Set the following environment variables:
    • CLOUDFLARE_API_TOKEN
    • CLOUDFLARE_ACCOUNT_ID
3. Set start command: `node server.js`

---

## Notes

- Images are generated using Cloudflare Workers AI.
- Your API token is stored securely on the backend and is never exposed to the browser.
- Generation time depends on model complexity and server availability.