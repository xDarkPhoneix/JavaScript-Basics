# AI Agents from Scratch (JavaScript / Node.js)

A step-by-step, beginner-friendly workshop that teaches you how **LLM apps and AI agents actually work** — using plain Node.js and zero frameworks.

No magic libraries. By the end, you will understand that an AI agent is just:
- **Normal JavaScript** (objects, arrays, JSON, functions, loops)
- **Normal HTTP API calls** (`fetch`, headers, `response.ok`)
- **A message list** (that gives the model "memory")
- **A system prompt** (that shapes behavior and output format)
- **Tools** (regular JS functions the model can *ask* your code to run)

---

## Requirements

- **Node.js `>= 20.6`** (uses built-in `fetch` and `--env-file=.env` — no `npm install` needed!)
- **[Ollama](https://ollama.com/)** installed and running locally on your laptop (no API key or paid account needed).

---

## Quick Setup

1. Copy the Ollama example env file to `.env`:

   ```bash
   cp .env.ollama.example .env
   ```

2. Make sure Ollama is running and pull the default model from `.env.ollama.example`:

   ```bash
   ollama pull qwen3:8b
   ```

*(Never commit `.env` to Git — it is already listed in `.gitignore`. Ollama does not check `LLM_API_KEY`, so leave `LLM_API_KEY=ollama` as is.)*

You can start with `00-warmup/` and `01-api-basics/` (`01a`–`01c`) even **before** setting up Ollama!

---

## Learning Roadmap

```text
00-warmup        → JS basics used in every AI app (.env, JSON, nested objects, arrays)
01-api-basics    → How HTTP APIs work (GET, POST, errors, real Weather API key TODO)
02-one-call      → Your first raw LLM API call (it's just a POST request!)
03-llm-helper    → Functions, parameters, and wrapping fetch() into a reusable helper
04-memory        → How chatbots "remember" (resending the messages array in a loop)
05-system-prompt → Steering behavior, tone, and structured JSON replies
06-tool-call     → Full 4-step tool-calling loop with a calculator tool
```

---

## What You Will Learn (Stage by Stage)

### Stage 00 — Warm-Up (`00-warmup/`)
Plain JavaScript building blocks that show up in every AI app.

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| `npm run 00a` | [`00a-read-env.js`](./00-warmup/00a-read-env.js) | `.env` | Reading settings and secrets safely with `process.env` |
| `npm run 00b` | [`00b-object-to-text.js`](./00-warmup/00b-object-to-text.js) | No | Converting JS objects ↔ JSON text with `JSON.stringify` / `JSON.parse` |
| `npm run 00c` | [`00c-nested-object.js`](./00-warmup/00c-nested-object.js) | No | Reading nested LLM reply shapes (`choices[0].message.content`) |
| `npm run 00d` | [`00d-array-of-objects.js`](./00-warmup/00d-array-of-objects.js) | No | Storing multiple `{ role, content }` message objects in an array |

---

### Stage 01 — API Basics (`01-api-basics/`)
Practice HTTP requests on a free public API before calling an AI model.  
Read the full guide: [`01-api-basics/README.md`](./01-api-basics/README.md)

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| `npm run 01a` | [`01a-get-request.js`](./01-api-basics/01a-get-request.js) | No | Making a `GET` request, reading status codes and headers |
| `npm run 01b` | [`01b-post-request.js`](./01-api-basics/01b-post-request.js) | No | Making a `POST` request with JSON headers and a stringified body |
| `npm run 01c` | [`01c-check-errors.js`](./01-api-basics/01c-check-errors.js) | No | Checking `response.ok` because `fetch()` doesn't throw on `404`/`500` |
| `npm run 01d` | [`01d-weather-todo.js`](./01-api-basics/01d-weather-todo.js) | Weather key | **Hands-on TODO:** Fetch live weather for Indian cities ([guide](./01-api-basics/01d-weather-todo.md)) |

---

### Stage 02 — One LLM Call (`02-one-call/`)
See that calling an LLM is just the same `POST` request from Stage 01 plus an `Authorization` header.

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| `npm run 02a` | [`02a-first-request.js`](./02-one-call/02a-first-request.js) | LLM | Sending one prompt and inspecting the **entire** raw JSON response |
| `npm run 02b` | [`02b-pick-the-answer.js`](./02-one-call/02b-pick-the-answer.js) | LLM | Extracting just the answer text using nested property access |
| `npm run 02c` | [`02c-handle-errors.js`](./02-one-call/02c-handle-errors.js) | LLM | Handling API/key/model errors cleanly before reading `data.choices[0]` |
| `npm run 02d` | [`02d-ask-from-terminal.js`](./02-one-call/02d-ask-from-terminal.js) | LLM | Asking custom questions (and practicing `process.argv`) |

---

### Stage 03 — Functions & Reusable LLM Helper (`03-llm-helper/`)
Practice defining, exporting, importing, and calling functions with parameters — then wrap the LLM `fetch()` call into one reusable helper used by Stages 04–06.

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| *(imported)* | [`03a-function-params.js`](./03-llm-helper/03a-function-params.js) | No | Exporting a simple `sayHello()` and a parameterized `greet(name, city)` |
| `npm run 03b` | [`03b-call-function.js`](./03-llm-helper/03b-call-function.js) | No | Importing and calling functions with required and optional arguments |
| *(imported)* | [`03c-llm-helper.js`](./03-llm-helper/03c-llm-helper.js) | LLM | Exporting `callLLM(messages, tools)` returning the full message object |
| `npm run 03d` | [`03d-use-helper.js`](./03-llm-helper/03d-use-helper.js) | LLM | Calling the LLM in just a few clean lines |

---

### Stage 04 — Memory (`04-memory/`)
Discover why LLMs are stateless and how **your code** creates the illusion of memory.

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| `npm run 04a` | [`04a-model-forgets.js`](./04-memory/04a-model-forgets.js) | LLM | Proof that separate API calls start from zero and forget your name |
| `npm run 04b` | [`04b-model-remembers.js`](./04-memory/04b-model-remembers.js) | LLM | Keeping one shared `messages` array and resending the conversation |
| `npm run 04c` | [`04c-mini-chat-loop.js`](./04-memory/04c-mini-chat-loop.js) | LLM | Building a mini terminal chatbot using `readline` + a `while` loop |

---

### Stage 05 — System Prompts (`05-system-prompt/`)
Control *how* the model responds without changing the user's question.

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| `npm run 05a` | [`05a-one-system-prompt.js`](./05-system-prompt/05a-one-system-prompt.js) | LLM | Giving the model a role/instructions with `{ role: "system" }` |
| `npm run 05b` | [`05b-compare-roles.js`](./05-system-prompt/05b-compare-roles.js) | LLM | Comparing how different system prompts transform the same question |
| `npm run 05c` | [`05c-json-output.js`](./05-system-prompt/05c-json-output.js) | LLM | Asking the model for JSON-only output your code can `JSON.parse()` |

---

### Stage 06 — Tool Calling (`06-tool-call/`)
Learn how AI agents actually *take actions* — using a simple `calculator` tool (`add`, `subtract`, `multiply`, `divide`).

| Command | File | Needs Key? | What you learn |
| --- | --- | --- | --- |
| `npm run 06a` | [`06a-just-the-tool.js`](./06-tool-call/06a-just-the-tool.js) | No | Half 1: a tool is just a regular JavaScript function (`calculator`) |
| `npm run 06b` | [`06b-describe-the-tool.js`](./06-tool-call/06b-describe-the-tool.js) | No | Half 2: the JSON schema "menu card" describing the tool to the model |
| `npm run 06c` | [`06c-model-requests-tool.js`](./06-tool-call/06c-model-requests-tool.js) | LLM | Proof the model **never runs your code** — it only returns `tool_calls` |
| `npm run 06d` | [`06d-run-the-request.js`](./06-tool-call/06d-run-the-request.js) | LLM | Parsing `toolCall.function.arguments` and running `calculator()` yourself |
| `npm run 06e` | [`06e-complete-tool-loop.js`](./06-tool-call/06e-complete-tool-loop.js) | LLM | Full 4-step loop: `user` → `assistant (tool_calls)` → `tool` → final answer |

---

## Core Concepts to Remember

1. **HTTP sends text, not JS objects** — `JSON.stringify()` packs data going out; `response.json()` / `JSON.parse()` unpacks data coming back.
2. **An LLM call is just a `POST` request** — same pattern as any REST API, just with an `Authorization: Bearer ...` header and `{ model, messages }` in the body.
3. **Always check `response.ok`** — `fetch()` does not throw on `401`, `404`, `429`, or `500`.
4. **Models have no built-in memory** — chat apps simply push every message into an array and resend it on each turn.
5. **System prompts shape behavior and format** — including returning structured JSON your app can parse.
6. **Models never execute your tools** — they send back a JSON request (`tool_calls`); *your* code validates it, executes the function, and sends the result back with `role: "tool"` and the matching `tool_call_id`.

---

## Troubleshooting

| Issue | What to check |
| --- | --- |
| `undefined` for `process.env.*` | Run via `npm run ...` or include `node --env-file=.env ...` |
| `fetch failed` on LLM scripts | Make sure Ollama is running locally (`http://localhost:11434`) |
| `401 Unauthorized` | Check `WEATHER_API_KEY` in `.env` for `01d` (Ollama ignores `LLM_API_KEY`) |
| `404` or model error | Pull the model first (e.g. `ollama pull qwen3:8b`) and check `LLM_URL` / `LLM_MODEL` in `.env` |
| No `tool_calls` in `06c`–`06e` | Small models sometimes answer directly; re-run or try a tool-capable Ollama model |

---

## Extra Files in This Repo

- [`01-api-basics/01d-weather-todo.md`](./01-api-basics/01d-weather-todo.md) — full instructions for the Indian cities OpenWeatherMap TODO exercise.
- [`marks-app/`](./marks-app/) — small standalone sample app (with its own `README.md` and tests).
- [`teaching.md`](./teaching.md) — instructor notes *(note: uses the earlier lesson numbering before `01-api-basics`, `00d`, `03a`/`03b`, and the `calculator` tool were added)*.
