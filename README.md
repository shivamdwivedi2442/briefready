<div align="center">

`</>` **BriefReady**

<img src="docs/briefready-pixel.svg" alt="BriefReady pixel wordmark" width="820">

# VAGUE ASK. → CLEAR BRIEF_

**Paste the client's message. See what is confirmed, what is unclear and what is still missing — before you start work.**

### [Live demo → https://briefready.bbroot.com](https://briefready.bbroot.com)

![NO SIGN-IN](https://img.shields.io/badge/NO_SIGN--IN-111111?style=for-the-badge) ![10 DECISION AREAS](https://img.shields.io/badge/10_DECISION_AREAS-ffd23f?style=for-the-badge&labelColor=111111) ![5000 CHAR INPUT](https://img.shields.io/badge/5000_CHAR_INPUT-fff4c2?style=for-the-badge&labelColor=111111) ![QUOTES VERIFIED](https://img.shields.io/badge/QUOTES_VERIFIED-b8f2c2?style=for-the-badge&labelColor=111111) ![9 TESTS PASSING](https://img.shields.io/badge/9_TESTS_PASSING-b8f2c2?style=for-the-badge&labelColor=111111) ![REACT 19](https://img.shields.io/badge/REACT_19-ff6a2b?style=for-the-badge&labelColor=111111) ![EXPRESS 5](https://img.shields.io/badge/EXPRESS_5-111111?style=for-the-badge&labelColor=ff6a2b)

■ NO SIGN-IN &nbsp; ■ QUOTES FROM THE REQUEST &nbsp; ■ NOTHING ASSUMED

</div>

```text
 ┌─ REQUEST.TXT ──────────────────────────────────────────┐ □ □ ■
 │ Build a modern website quickly                          │
 └─────────────────────────────────────────────────────────┘
                          │
                          ▼  AI suggests, code verifies
 ┌─ EDITABLE_BRIEF ───────────────────────────────────────┐ □ □ ■
 │ Project type  [ website  ]  CONFIRMED  “website”        │
 │ Design        [ modern   ]  UNCLEAR    “modern”         │
 │ Features      [ TBC      ]  MISSING                     │
 │ Deadline      [ quickly  ]  UNCLEAR    “quickly”        │
 └─────────────────────────────────────────────────────────┘
                          │
                          ▼
 ┌─ ASK_THE_CLIENT ───────────────────────────────────────┐ top 5 first
 │ 01  How many pages or screens do you need?              │
 │ 02  What is your budget range?                          │
 │ 03  What is the final deadline?                         │
 └─────────────────────────────────────────────────────────┘
```

| Status | Badge | Meaning |
| --- | --- | --- |
| Confirmed | ![CONFIRMED](https://img.shields.io/badge/CONFIRMED-b8f2c2?style=for-the-badge&labelColor=111111) | Backed by the client's exact words |
| Unclear | ![UNCLEAR](https://img.shields.io/badge/UNCLEAR-ffe27a?style=for-the-badge&labelColor=111111) | Mentioned vaguely — needs a question |
| Missing | ![MISSING](https://img.shields.io/badge/MISSING-ffb4a8?style=for-the-badge&labelColor=111111) | Not in the request at all — shown as `To be confirmed` |

> **The rule:** nothing is presented as a fact unless it is the client's own words.

---

## ■ REQUEST.TXT — one input, ten decisions

Paste one project request (up to 5000 characters) and keep the original wording beside the review. BriefReady extracts ten decision areas:

| # | Decision area | What it captures |
| --- | --- | --- |
| 01 | Project type | What is being built — website, web app, mobile app |
| 02 | Features | Must-have functionality |
| 03 | Pages / screens | Scope size |
| 04 | Content | Who provides text, photos and other material |
| 05 | Constraints | Tech limits, must-nots, negated features like "no login" |
| 06 | Deadline | When it is needed |
| 07 | Budget | Price range or expectation |
| 08 | Design | Style, brand, references |
| 09 | Responsibilities | Who does what |
| 10 | Definition of done | How testing and sign-off work |

Two built-in samples: `"Build a modern website quickly"` and a detailed bakery request.

## □ EDITABLE_BRIEF — what you get

| Panel | What it does |
| --- | --- |
| `REQUEST.TXT` | Paste, clear, load a sample, see `n/5000` characters |
| Status cards | Live counts of confirmed / unclear / missing plus open questions |
| `BRIEF CLARITY` | Progress bar: how many of the 10 areas are fully confirmed |
| `ORIGINAL_REQUEST` | The untouched message; sticky beside the brief while you edit |
| `EDITABLE_BRIEF` | Change any value or status. Confirmed values show the exact quote |
| Quote highlighting | Tap a quote in the brief and it lights up inside the original request |
| `CHECKLIST` | Uses only confirmed details; add your own items, remove generated ones |
| `ASK_THE_CLIENT` | Prioritised questions, top 5 first and expandable; edit any question |
| Export | Copy questions, copy the full brief or download `briefready-brief.txt` |
| Theme | Light by default, dark mode optional, remembers your choice |
| SEO | Optimised title, description, canonical, Open Graph, Twitter card, JSON-LD (WebSite, WebApplication, FAQPage), `robots.txt`, dynamic `sitemap.xml`, web manifest, favicons and 1200×630 share image |
| Draft | Auto-saves in this browser only (`localStorage`) |

Vague wording such as "modern", "simple", "quickly", "ASAP" — and Hinglish equivalents like "sundar" and "jaldi" — is flagged as **unclear**, even if the AI marked it confirmed.

## ■ HOW IT AVOIDS ASSUMPTIONS

1. Gemini returns suggested points, each with a quote.
2. The server drops any point whose quote is not an exact slice of the request (`server/src/services/verify.js`).
3. A confirmed value is always the quote itself, never AI-written text.
4. Single vague words ("modern", "asap") are forced to **unclear**.
5. Negated features ("no login") move to constraints instead of becoming deliverables.
6. If there is no API key or the AI fails, built-in rules produce the draft and the UI says which engine ran.
7. Editing a confirmed value is allowed, but the UI marks it: *"Edited by you, not the client's words"*.

## □ ARCHITECTURE

```text
Browser (React + Vite)
   │  POST /api/analyze { text }
   ▼
Express server (server/src)
   ├─ zod validation (3–5000 chars) + rate limit (10 req/min/IP)
   ├─ Gemini generateContent (JSON response, temperature 0, model fallback list)
   ├─ verify(): exact-quote check, vague-word downgrade, negation → constraints,
   │            built-in rules fallback (client/src/analyze.js is shared)
   └─ serves client/dist in production (single origin, no CORS needed)
```

- **AI only suggests, code verifies.** The trust boundary is on the server, so prompt drift cannot create confirmed requirements.
- **Shared analyser module** (`client/src/analyze.js`) gives the client a complete offline fallback and keeps field names, priorities and question text identical on both sides.
- **Model fallback** (`server/src/services/gemini.js`): tries `gemini-flash-latest`, `gemini-flash-lite-latest` and older flash models in order, with an 18s total budget and 8s per attempt.
- **No database or accounts.** The request is processed in memory and is not stored by the server; only your browser stores the draft.
- **Single deployable server.** Express serves the built frontend and the API on one port.

## ■ PROJECT_STRUCTURE

Every file has one job, so a new developer can open just the part they need.

```text
client/src
├─ App.jsx                 layout only: connects hooks + components
├─ analyze.js              shared rule-based analyser (client + server)
├─ api.js                  POST /api/analyze, falls back to rules offline
├─ components/
│  ├─ Panel.jsx            shared box + title bar
│  ├─ Hero.jsx             pixel wordmark + headline
│  ├─ BriefReadyTitle.jsx  pixel wordmark renderer
│  ├─ RequestPanel.jsx     REQUEST.TXT input + samples
│  ├─ BriefSummary.jsx     status counts + clarity bar
│  ├─ OriginalRequestPanel.jsx
│  ├─ BriefEditor.jsx      editable fields (one row per point)
│  ├─ StatusSelect.jsx     accessible status dropdown
│  ├─ Highlighted.jsx      highlights a quote in the original request
│  ├─ ChecklistPanel.jsx   confirmed deliverables + custom items
│  ├─ AskClientPanel.jsx   questions, copy and download actions
│  ├─ SiteHeader.jsx / SiteFooter.jsx
│  └─ Effects.jsx          decorative pixel canvas
├─ constants/
│  ├─ ui.js                storage keys, samples, status and icon maps
│  └─ pixelLetters.js      8-column pixel font for the wordmark
├─ hooks/
│  ├─ useBrief.js          all brief state, saving and actions
│  ├─ useTheme.js          light/dark mode state
│  └─ useClipboard.js      copy feedback timer
└─ lib/
   ├─ briefModel.js        pure derived data: questions, checklist, clarity
   ├─ storage.js           safe localStorage helpers
   └─ download.js          text file download helper

server/src
├─ index.js                entry point: load config, start server
├─ config.js               env vars → config object
├─ app.js                  Express wiring only
├─ routes/
│  ├─ health.js            GET /api/health
│  └─ analyze.js           zod validation, rate limit, POST /api/analyze
├─ services/
│  ├─ gemini.js            Gemini call, prompt and model fallback
│  └─ verify.js            exact-quote check, vague words, negation rules
└─ middleware/
   └─ errorHandler.js      JSON error responses
```

Read the code in this order:

1. `client/src/analyze.js` — the shared fields, rule fallback and question text.
2. `client/src/lib/briefModel.js` — how points become questions, checklist and clarity.
3. `client/src/hooks/useBrief.js` and `client/src/App.jsx` — state flow and layout.
4. `server/src/app.js` and `server/src/routes/analyze.js` — HTTP flow.
5. `server/src/services/gemini.js` and `server/src/services/verify.js` — AI call and trust checks.

**Frontend data flow:** `RequestPanel` → `useBrief.generate()` → `api.getBrief()` → `useBrief` state → presentational components.

**Backend request flow:** `app.js` → `routes/analyze.js` (validate) → `services/gemini.js` → `services/verify.js` → JSON response.

## ■ TECH STACK

| Layer | Tools |
| --- | --- |
| Frontend | React 19, Vite 8, Tailwind CSS v4, local fonts (Space Grotesk + Space Mono via Fontsource) |
| Backend | Node 22+, Express 5, Zod 4, express-rate-limit |
| AI | Google Gemini API (`generativelanguage.googleapis.com/v1beta/models/{model}:generateContent`), JSON output mode; `GEMINI_MODELS` overrides the model order |
| Tests | Node's built-in test runner (`node --test`) |
| Icons | 13 hand-made SVG status and field icons in `client/src/assets/` |

## □ DESIGN LANGUAGE

The UI is a neo-brutalist paper sheet: cream grid paper, ink borders, hard shadows, mono labels.

| Token | Value | Where it shows up |
| --- | --- | --- |
| Paper | `#fff4c2` | Page background with a 32px grid |
| Ink | `#111111` | 3px borders, 8px hard shadows |
| Signal yellow | `#ffd23f` | Panel title bars, highlighted quote |
| Action orange | `#ff6a2b` | Primary buttons, focus ring, clarity bar, dark shadows |
| Pixel green | `#22e066` | Hard shadow of every pixel in the `BRIEFREADY` wordmark |
| Confirmed | `#b8f2c2` | Status cards and badges |
| Unclear | `#ffe27a` | Status cards and badges |
| Missing | `#ffb4a8` | Status cards and badges |
| Night | `#0a0a0a` / `#171717` | Dark theme background and panels |
| Type | Space Grotesk / Space Mono | Body copy / labels, bars and buttons |

## ■ API

| Method | Path | Body | Response |
| --- | --- | --- | --- |
| GET | `/api/health` | — | `{ ok: true, ai: true\|false }` |
| POST | `/api/analyze` | `{ "text": "..." }` | `{ points: [...], model: "..." }` |

Errors: `400` invalid text, `503` AI key not configured, `502` AI analysis failed, `429` rate limit. The frontend falls back to rule-based analysis when the API is unavailable.

## □ RUN LOCALLY (Node 22+)

```bash
# server
cd server
npm install
cp env.example .env       # add GEMINI_API_KEY (optional; rules still work without it)
npm start                 # API on http://localhost:5000

# client (second terminal)
cd client
npm install
npm run dev               # http://localhost:5173  (proxies /api to :5000)
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `GEMINI_API_KEY` | No | Enables AI analysis; without it the built-in rules run |
| `GEMINI_MODELS` | No | Comma-separated model order override |
| `PORT` | No | Server port (default `5000`) |
| `SITE_URL` | No | Public origin for canonical, Open Graph and sitemap URLs (defaults to `https://briefready.bbroot.com`) |
| `VITE_SITE_URL` | No | Build-time public origin for static hosts; only needed when Express does not serve the app |

## ■ PRODUCTION / DEPLOY

Live at **https://briefready.bbroot.com** on AWS.

```bash
cd client && npm install && npm run build
cd ../server && npm install --omit=dev && npm start
```

Express serves `client/dist` and the API on the same port. Put Nginx or the host's HTTPS proxy in front.

AWS (EC2 / Node host) deployment:

- **Build command:** `cd client && npm install && npm run build && cd ../server && npm install --omit=dev`
- **Start command:** `cd server && npm start`
- **Env:** `GEMINI_API_KEY`, `PORT`, `SITE_URL=https://briefready.bbroot.com`
- **GitHub Actions CD:** set `AWS_SSH_HOST`, `AWS_SSH_USER`, `AWS_SSH_KEY` secrets (and optional `AWS_APP_DIR` variable, default `/var/www/briefready`). Pushes to `main` deploy over SSH after tests pass; the job is skipped safely if secrets are missing.

## □ TESTS

```bash
cd client && npm test     # 6 tests
cd server && npm test     # 3 tests
```

| Suite | Covers |
| --- | --- |
| Client `analyze.test.js` | Vague requests are not facts; every quote exists in the request; hedged features stay unclear; vague words flagged beside clear details; responsibilities captured; basic Hinglish requests |
| Server `app.test.js` | Invented AI quotes are never confirmed; bad input / missing key / broken AI handled; next model is tried when one fails |

Manual checklist:

- [ ] Sample 1 ("Build a modern website quickly") and the bakery request produce the expected confirmed / unclear / missing split.
- [ ] Editing a value, changing status, removing a checklist item, expanding questions, copy and download flows.
- [ ] Dark/light toggle, keyboard-only status dropdown (Tab, ArrowDown, Escape), mobile width layout.
- [ ] Server running with and without the Gemini key (AI path and rules fallback).

## ■ ROUND 2 PROGRESS AGAINST THE ROUND 1 PLAN

The core BriefReady workflow is implemented: users can paste a project request, review and edit the generated brief, check Confirmed / Unclear / Missing statuses, verify original source quotes, use quote highlighting, view the clarity score, review the confirmed deliverables checklist, and copy or export the brief as TXT.

**Implemented in Round 2:**
- Core request-to-brief workflow.
- Editable decision statuses and generated brief.
- Original quote verification and quote highlighting.
- Clarity score and confirmed deliverables checklist.
- Prioritised client questions.
- Copy and TXT export.

**Deferred from the Round 1 plan:**
- User accounts and database-backed saved projects.
- A shareable client answer link where clients can answer questions directly.

Drafts are currently saved in the browser using localStorage. Users can share the brief by copying or exporting it. TXT export is not a replacement for the planned client answer link.

## ■ PRIVACY, SECURITY & RESPONSIBLE DESIGN

| Area | What we do |
| --- | --- |
| Privacy | No sign-in, no cookies, no analytics, no database. The request goes to Google Gemini only for analysis when the server has a key; the server does not log or store it (only error messages on failure). Drafts stay in `localStorage` and clear with **New brief**. |
| Security | API key lives only in server env (`.env` is git-ignored). 20kb body limit, strict zod validation, 10 analyses/minute per IP, React escaping, no user-supplied HTML rendered. |
| Human oversight | AI output is a suggestion checked against the original text. Every field, status and checklist item is editable, and edited confirmed values are visibly marked. |
| Accessibility | Semantic headings and labels, `aria-label` on inputs, listbox semantics and keyboard support for the status dropdown, `aria-live` copy feedback, `progressbar` roles for clarity, visible focus outlines, `prefers-reduced-motion`, light theme by default with optional dark mode, high-contrast text on pastel cards. |
| Responsible limits | Vague wording is never silently upgraded to a fact. Missing decisions show as `To be confirmed` and become client questions. |

## □ KNOWN LIMITATIONS

- Drafts live only in the current browser (no accounts or cross-device sync).
- A client answer link is not implemented; questions and brief are shared by copy or `.txt` download.
- Built-in fallback rules cover English plus basic Hinglish keywords; full Hindi grammar needs the AI path.
- Export is `.txt`, not PDF.
- AI quality and availability depend on the Gemini quota; the app degrades to rules and labels the analysis as rule-based.
- One request is analysed at a time; drafts can be lost if browser storage is cleared.

## □ ROADMAP

### Three planned Round 3 improvements

1. **No-login client answer link:** Generate a secure, expiring link so clients can answer prioritised questions without creating an account. Their answers will update the corresponding brief fields.

2. **Quote highlighting refinement:** Improve source navigation and highlighting for long requests, repeated phrases and edge cases. The basic quote-highlighting feature is already implemented.

3. **Clarity score and client approval:** Connect client answers and resolved decisions to the clarity score, then add a client approval action with approval status and date tracking.

### Longer-term roadmap

4. Saved project list / optional workspace sync across devices.
5. PDF export and a shareable brief page.
6. Expand the rule-based engine for more Indian languages and more vague-term patterns.
7. Version history for a brief and multiple briefs per client.
8. Privacy-preserving load/error telemetry and a small evaluation set of anonymised real requests.

## □ AUTHOR / CONTRIBUTION

Solo project by **Shivam Dwivedi (Shivam Coder)** — problem framing, product/UI design, frontend, backend, Gemini prompt and verification logic, tests and documentation.

```text
© 2026 SHIVAM CODER (SHIVAM DWIVEDI)
```

All rights reserved.
