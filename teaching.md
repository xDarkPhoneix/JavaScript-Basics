# Teaching Guide: Breaking `agents-lecture-1-demo` into Small Student Programs

A complete analysis of this project plus a step-by-step ladder of tiny, runnable JavaScript programs you can copy into a new teaching project. Every program teaches **one idea** in ~5–25 lines so students can understand it, modify it, and write their own version from scratch.

---

## Part 1: Full Project Analysis

### What this project is
`agents-lecture-1-demo` is a **zero-dependency**, plain Node.js (>= 20.6, ES modules) demo teaching the 4 core ideas behind an AI agent using the standard OpenAI-compatible Chat Completions HTTP API (`/v1/chat/completions`).

### File map

| File / Folder | Lines | Role | Key concept |
|---|---|---|---|
| `package.json` | 12 | Scripts & module config | `"type": "module"`, Node `--env-file=.env` (no `dotenv` package needed) |
| `.env.openrouter.example` | 5 | Cloud model config | `LLM_URL`, `LLM_API_KEY`, `LLM_MODEL` for OpenRouter (`google/gemma-4-31b-it:free`) |
| `.env.ollama.example` | 5 | Local model config | Same 3 env vars for Ollama (`http://localhost:11434/v1/chat/completions`, `qwen3:8b`) |
| `1-one-call.js` | 38 | Raw HTTP call | An LLM call is just a `POST` request with `fetch` + JSON |
| `llm.js` | 28 | Reusable helper | Wraps Demo 1 into `export async function callLLM(messages, tools)` |
| `2-memory.js` | 37 | Conversation state | LLMs are stateless; **your array** is the memory |
| `3-system-prompt.js` | 30 | Behavior control | `{ role: "system" }` steers tone, rules, and output format (e.g., JSON) |
| `4-tool-call.js` | 66 | Tool calling | 4-step handshake: send tool schema -> model asks -> *your code* runs -> send result back |
| `pause.js` | 14 | Demo pacing helper | Waits for Enter via `node:readline/promises` |
| `marks-app/` | 4 small files | Target folder for Demo 4 | Contains a tiny `average()` function with an **intentional bug** (see notes below) |
| `sample-output/1–4.txt` | — | Offline backup outputs | Lets students read what each demo prints without an API key or Ollama |

### How the pieces connect

```text
.env (LLM_URL, LLM_API_KEY, LLM_MODEL)
          │
          ▼
     1-one-call.js ──(extracted into a function)──► llm.js
                                                       │
                       ┌───────────────────────────────┼───────────────────────────────┐
                       ▼                               ▼                               ▼
                  2-memory.js                  3-system-prompt.js                 4-tool-call.js
               (messages array)                 (system role)                  (tools + 4 steps)
                                                                                 │          │
                                                                                 ▼          ▼
                                                                             pause.js   marks-app/
```

### The core mental model (4 sentences for students)
1. **Demo 1:** An LLM is not magic — it is just a `fetch()` POST request that sends JSON and returns JSON.
2. **Demo 2:** An LLM has zero memory — it only knows what you send in the `messages` array *right now*.
3. **Demo 3:** A `system` message is the instruction card you slip to the model before the user speaks.
4. **Demo 4:** A model **cannot** touch your laptop — it can only *ask* your code to run a function, and your code decides whether to run it and sends the text result back.

### Good-to-know details & quirks (for you as the teacher)
- **Zero installs:** Uses built-in Node 20.6+ features: `fetch`, `--env-file=.env`, `node:fs`, `node:readline/promises`, `node:test`, `node:assert`.
- **Same code, two backends:** Swapping `.env` switches between OpenRouter (cloud) and Ollama (local) with zero code changes because both speak the `/v1/chat/completions` format.
- **Hidden bug in `marks-app/marks.js`:** Line 4 has `for (let i = 1; i < marks.length; i++)` instead of `i = 0`, so `marks-app/marks.test.js` (`average([80, 90, 100]) === 90`) fails with `63.33...`. Great segue into Lecture 2 or a homework challenge ("give the model tools to read the file and fix the bug").
- **Minor drift in `sample-output/`:**
  - `sample-output/1.txt` shows labels `THE RAW REPLY` / `JUST THE TEXT`, whereas `1-one-call.js` prints `THE WHOLE REPLY` / `JUST THE ANSWER`.
  - `sample-output/2.txt` prints `Messages in the list now: 4`, whereas `2-memory.js` omits that line.
  - `sample-output/4.txt` prints `Running list_files with { path: 'marks-app' }`, whereas `4-tool-call.js` prints only `result`.
- **Neat JS detail in `llm.js`:** When `tools` is omitted (`undefined`), `JSON.stringify({ model, messages, tools })` automatically drops the `tools` key from the JSON body.
- **Real-world flakiness in Demo 4:** Small/free models sometimes answer directly without `tool_calls`, or hallucinate a wrong folder path (`ENOENT`). Tell students this upfront so they don't think their code is broken.
- **Free tier budget:** OpenRouter's free default is 20 req/min, 50 req/day. Running all 4 original demos once uses **10 requests** (Demo 1 = 1, Demo 2 = 4, Demo 3 = 3, Demo 4 = 2).

---

## Part 2: Why Break the Demos Down?

In the original files, beginners hit **3 unrelated hurdles at the same time**:
1. Plain JavaScript concepts (`process.env`, `JSON.stringify`/`JSON.parse`, nested objects, `async/await`, `import`/`export`).
2. HTTP API concepts (`fetch`, `method: "POST"`, `headers`, `Authorization`, `response.ok`).
3. AI / Agent concepts (`messages`, roles, statelessness, `tool_calls`, `tool_call_id`).

Below, every concept gets its own **5–25 line standalone file**. Run each one with:
```bash
node --env-file=.env <filename>.js
```
*(Stage 0 uses 0 API calls and doesn't even need `.env` except `00a-read-env.js`!)*

---

## Stage 0 — Warm-Up: Plain JS Only (0 API calls)

> Goal: Remove fear of `.env`, JSON, and nested objects before spending a single API request.

### `00a-read-env.js` — Keeping secrets out of code
- **Teaches:** Reading variables from `.env` with `process.env`.
- **Analogy:** A locker with your key inside — your code asks for the key by label instead of writing the key on the whiteboard.

```js
// Run: node --env-file=.env 00a-read-env.js
console.log("URL:  ", process.env.LLM_URL);
console.log("Model:", process.env.LLM_MODEL);
console.log("Key loaded?", Boolean(process.env.LLM_API_KEY));
```
- **Student challenge:** Add `STUDENT_NAME=YourName` to `.env` and print a greeting. *(Remind them: never print or commit real API keys!)*

---

### `00b-object-to-text.js` — Packing & unpacking JSON
- **Teaches:** `JSON.stringify` (object -> text) and `JSON.parse` (text -> object).
- **Analogy:** The internet only delivers flat letters (text). You fold your JS object into text to send it, and unfold it back into an object when it arrives.

```js
// Run: node 00b-object-to-text.js
const message = { role: "user", content: "Hello!" };

const text = JSON.stringify(message);
console.log("As text:  ", text, "| type:", typeof text);

const backToObject = JSON.parse(text);
console.log("As object:", backToObject.content, "| type:", typeof backToObject);
```
- **Student challenge:** Create an object for a student `{ name, age, hobby }`, stringify it, parse it back, and print only `hobby`.

---

### `00c-nested-object.js` — Reading the reply shape (without calling AI)
- **Teaches:** How to reach inside `data.choices[0].message.content`.
- **Analogy:** Opening a gift box inside a shipping box.

```js
// Run: node 00c-nested-object.js
const fakeReply = {
  model: "demo-model",
  choices: [
    {
      index: 0,
      message: {
        role: "assistant",
        content: "A variable is a labeled box that stores a value.",
      },
    },
  ],
};

console.log(fakeReply.choices[0].message.content);
```
- **Student challenge:** Add a second item to `choices` with a different message and print `choices[1].message.content`.

---

## Stage 1 — Breaking Down `1-one-call.js` (HTTP Call)

> Real-life analogy: Calling a restaurant API to place one order and reading the receipt they hand back.

### `01a-first-request.js` — Send a POST and print everything
- **Teaches:** `fetch` with `POST`, headers, `JSON.stringify` body, and `response.json()`.

```js
// Run: node --env-file=.env 01a-first-request.js
const response = await fetch(process.env.LLM_URL, {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + process.env.LLM_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: process.env.LLM_MODEL,
    messages: [{ role: "user", content: "Say hi in 5 words." }],
  }),
});

const data = await response.json();
console.log(JSON.stringify(data, null, 2));
```
- **Student challenge:** Change `"Say hi in 5 words."` to your own question and look for `usage.total_tokens` in the output.

---

### `01b-pick-the-answer.js` — Extract just the text
- **Teaches:** Connecting `00c-nested-object.js` to the real API reply.

```js
// Run: node --env-file=.env 01b-pick-the-answer.js
const response = await fetch(process.env.LLM_URL, {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + process.env.LLM_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: process.env.LLM_MODEL,
    messages: [{ role: "user", content: "Explain what a variable is in one sentence." }],
  }),
});

const data = await response.json();
const answer = data.choices[0].message.content;
console.log(answer);
```
- **Student challenge:** Also print `data.usage.total_tokens` on the next line.

---

### `01c-handle-errors.js` — Fail nicely instead of crashing
- **Teaches:** Always check `response.ok` (and `!data.choices`) before reading `data.choices[0]`.

```js
// Run: node --env-file=.env 01c-handle-errors.js
const response = await fetch(process.env.LLM_URL, {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + process.env.LLM_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: process.env.LLM_MODEL,
    messages: [{ role: "user", content: "What is 2 + 2?" }],
  }),
});

const data = await response.json();

if (!response.ok || !data.choices) {
  console.log("Request failed! Status:", response.status);
  console.log(data);
  process.exit(1);
}

console.log(data.choices[0].message.content);
```
- **Student challenge:** Temporarily change `model` to `"wrong-model-name"` and watch your error check catch it cleanly. Then change it back!

---

### `01d-ask-from-terminal.js` — Ask any question without editing the file
- **Teaches:** Reading a CLI argument with `process.argv[2]`. Students immediately feel like they built a CLI app!

```js
// Run: node --env-file=.env 01d-ask-from-terminal.js "Why is the sky blue?"
const question = process.argv[2] || "Tell me one fun science fact.";

const response = await fetch(process.env.LLM_URL, {
  method: "POST",
  headers: {
    "Authorization": "Bearer " + process.env.LLM_API_KEY,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    model: process.env.LLM_MODEL,
    messages: [{ role: "user", content: question }],
  }),
});

const data = await response.json();
console.log("Q:", question);
console.log("A:", data.choices[0].message.content);
```
- **Student challenge:** Run it with 3 different questions from the terminal without touching the code.

---

## Stage 2 — Bridge: Extracting `llm.js` (Reusable Helper)

> Explain to students: "Tired of copy-pasting those 15 lines of `fetch()`? That's why programmers put repeated code inside a function and export it."

### `02a-llm-helper.js` — Wrap `fetch` in one function
- **Teaches:** `export async function` + returning `data.choices[0].message` (the whole message object, not just `.content`, so Stage 5 can read `tool_calls` too).

```js
export async function callLLM(messages, tools) {
  const response = await fetch(process.env.LLM_URL, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.LLM_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL,
      messages,
      tools, // omitted automatically by JSON.stringify when undefined
    }),
  });

  const data = await response.json();
  if (!response.ok || !data.choices) {
    console.log("Request failed! Status:", response.status);
    console.log(data);
    process.exit(1);
  }

  return data.choices[0].message;
}
```

---

### `02b-use-helper.js` — One-line AI call
- **Teaches:** `import { callLLM }` makes every future program tiny and readable.

```js
// Run: node --env-file=.env 02b-use-helper.js
import { callLLM } from "./02a-llm-helper.js";

const reply = await callLLM([
  { role: "user", content: "Explain an array in one short sentence." },
]);

console.log(reply.content);
```
- **Student challenge:** Call `callLLM` twice with two different questions and print both answers.

---

## Stage 3 — Breaking Down `2-memory.js` (Memory)

> Real-life analogy: Calling a stranger on the phone. Each call starts from zero unless you read the previous notes back to them first.

### `03a-model-forgets.js` — The problem: stateless calls
- **Teaches:** Two separate `messages` arrays mean two unrelated calls.

```js
// Run: node --env-file=.env 03a-model-forgets.js
import { callLLM } from "./02a-llm-helper.js";

const reply1 = await callLLM([{ role: "user", content: "My name is Riya." }]);
console.log("Model:", reply1.content);

const reply2 = await callLLM([{ role: "user", content: "What is my name?" }]);
console.log("Model:", reply2.content);
```
- **Student challenge:** Replace `"Riya"` with your name and predict the second answer before running it.

---

### `03b-model-remembers.js` — The fix: one shared array
- **Teaches:** Pushing both the user messages *and* the assistant's reply into the same `messages` list.

```js
// Run: node --env-file=.env 03b-model-remembers.js
import { callLLM } from "./02a-llm-helper.js";

const messages = [{ role: "user", content: "My name is Riya." }];
const reply1 = await callLLM(messages);
console.log("Model:", reply1.content);

messages.push(reply1); // save what the model said
messages.push({ role: "user", content: "What is my name?" }); // add next question

const reply2 = await callLLM(messages);
console.log("Model:", reply2.content);
console.log("Messages in list now:", messages.length);
```
- **Student challenge:** Add a third turn asking `"What was the first thing I told you?"` and notice `messages.length` grows every time (and token cost grows too!).

---

### `03c-mini-chat-loop.js` — Build your own terminal chatbot!
- **Teaches:** A real chat app is literally just `03b` inside a `while` loop. *(Tip: mention this is a mini version of how ChatGPT's chat window works.)*

```js
// Run: node --env-file=.env 03c-mini-chat-loop.js
import { createInterface } from "node:readline/promises";
import { callLLM } from "./02a-llm-helper.js";

const rl = createInterface({ input: process.stdin, output: process.stdout });
const messages = [];

while (true) {
  const input = await rl.question("You: ");
  if (!input || input === "exit") break;

  messages.push({ role: "user", content: input });
  const reply = await callLLM(messages);
  messages.push(reply);

  console.log("AI: ", reply.content);
  console.log("(History size:", messages.length, "messages)\n");
}

rl.close();
```
- **Student challenge:** Add a `/clear` command that resets `messages.length = 0` so the bot forgets everything on command.

---

## Stage 4 — Breaking Down `3-system-prompt.js` (System Prompts)

> Real-life analogy: Giving an actor a character card before they walk on stage — same question, totally different performance.

### `04a-one-system-prompt.js` — Meet the `system` role
- **Teaches:** Placing `{ role: "system", content: ... }` at the start of `messages`.

```js
// Run: node --env-file=.env 04a-one-system-prompt.js
import { callLLM } from "./02a-llm-helper.js";

const messages = [
  { role: "system", content: "You are a pirate. Answer in two short sentences." },
  { role: "user", content: "What is a loop in programming?" },
];

const reply = await callLLM(messages);
console.log(reply.content);
```
- **Student challenge:** Change `"pirate"` to `"5-year-old child"` or `"sports commentator"` and compare replies.

---

### `04b-compare-roles.js` — One question, many personalities
- **Teaches:** Data-driven looping (`for...of`) over an array of system prompts.

```js
// Run: node --env-file=.env 04b-compare-roles.js
import { callLLM } from "./02a-llm-helper.js";

const question = "What is a loop in programming?";
const roles = [
  "You are a strict teacher. Never give the answer. Ask one question that makes the student think.",
  "Explain using only a cooking analogy in 2 sentences.",
  "Explain using at most 5 words.",
];

for (const systemPrompt of roles) {
  const reply = await callLLM([
    { role: "system", content: systemPrompt },
    { role: "user", content: question },
  ]);

  console.log("SYSTEM:", systemPrompt);
  console.log("MODEL: ", reply.content);
  console.log("----------------------------------------");
}
```
- **Student challenge:** Add your own 4th role to the `roles` array (e.g., `"Answer only as a haiku."`).

---

### `04c-json-output.js` — Make the model return data your code can use
- **Teaches:** System prompts aren't just for fun voices — they let your code parse the reply with `JSON.parse`.

```js
// Run: node --env-file=.env 04c-json-output.js
import { callLLM } from "./02a-llm-helper.js";

const reply = await callLLM([
  {
    role: "system",
    content: 'Reply ONLY with raw JSON: {"term": "...", "meaning": "..."}. No extra text or markdown.',
  },
  { role: "user", content: "What is a loop in programming?" },
]);

console.log("Raw text:", reply.content);

try {
  const obj = JSON.parse(reply.content);
  console.log("Term:   ", obj.term);
  console.log("Meaning:", obj.meaning);
} catch {
  console.log("Model did not return clean JSON. Try running again!");
}
```
- **Student challenge:** Change the JSON shape to include a 3rd field: `"example"` (a 1-line JS example) and print it separately.

---

## Stage 5 — Breaking Down `4-tool-call.js` (Tool Calling)

> Real-life analogy: A chef locked in a room with no pantry. They write *"Please fetch the spice list from shelf A"* on a ticket (`tool_calls`). **You** walk to the pantry (`list_files`), write what you found on a reply ticket (`role: "tool"`), and slide it back under the door.

The original `4-tool-call.js` does 5 things at once. Split it into these 5 crystal-clear steps:

### `05a-just-the-tool.js` — Half 1: The JS function (0 API calls)
- **Teaches:** A "tool" is just an ordinary JavaScript function. No AI here at all!

```js
// Run: node 05a-just-the-tool.js
import { readdirSync } from "node:fs";

function list_files(input) {
  const names = readdirSync(input.path);
  return names.join("\n");
}

console.log(list_files({ path: "marks-app" }));
```
- **Student challenge:** Pass `"."` instead of `"marks-app"` to list the current folder.

---

### `05b-describe-the-tool.js` — Half 2: The menu card the model sees (0 API calls)
- **Teaches:** The model never sees your JS function body — it only sees this JSON description.

```js
// Run: node 05b-describe-the-tool.js
const listFilesDescription = {
  type: "function",
  function: {
    name: "list_files",
    description: "List the names of the files in a folder.",
    parameters: {
      type: "object",
      properties: {
        path: { type: "string", description: "The folder to look in" },
      },
      required: ["path"],
    },
  },
};

console.log("Only THIS is sent to the model:");
console.log(JSON.stringify([listFilesDescription], null, 2));
```
- **Student challenge:** Write a second menu card called `read_file` with a required `path` string parameter (no AI call yet).

---

### `05c-model-requests-tool.js` — Stop at Step 2: Prove nothing ran yet!
- **Teaches:** The **single biggest lightbulb moment** in agent engineering: the model does **not** run your tool. It only returns a JSON request (`reply.tool_calls`).

```js
// Run: node --env-file=.env 05c-model-requests-tool.js
import { callLLM } from "./02a-llm-helper.js";

const tools = [
  {
    type: "function",
    function: {
      name: "list_files",
      description: "List the names of the files in a folder.",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string", description: "The folder to look in" },
        },
        required: ["path"],
      },
    },
  },
];

const reply = await callLLM(
  [{ role: "user", content: "What files are in my marks-app folder?" }],
  tools,
);

console.log("Model replied:");
console.log(JSON.stringify(reply, null, 2));
console.log("\nNotice: list_files does NOT even exist in this file yet!");
```
- **Student challenge:** Point out `toolCall.id`, `function.name`, and notice `function.arguments` is a **string** (not an object yet!).

---

### `05d-run-the-request.js` — Step 3: Your code runs the requested tool
- **Teaches:** Guarding `if (!reply.tool_calls)`, parsing `arguments` with `JSON.parse`, and executing the JS function.

```js
// Run: node --env-file=.env 05d-run-the-request.js
import { readdirSync } from "node:fs";
import { callLLM } from "./02a-llm-helper.js";

function list_files(input) {
  return readdirSync(input.path).join("\n");
}

const tools = [
  {
    type: "function",
    function: {
      name: "list_files",
      description: "List the names of the files in a folder.",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string", description: "The folder to look in" },
        },
        required: ["path"],
      },
    },
  },
];

const reply = await callLLM(
  [{ role: "user", content: "What files are in my marks-app folder?" }],
  tools,
);

if (!reply.tool_calls) {
  console.log("Model answered directly:", reply.content);
  process.exit();
}

const toolCall = reply.tool_calls[0];
const input = JSON.parse(toolCall.function.arguments); // text -> object
console.log("Model asked to run:", toolCall.function.name, "with", input);

const result = list_files(input);
console.log("\nResult from OUR code:\n" + result);
```
- **Student challenge:** Notice we haven't sent `result` back to the model yet! Also ask: *"What if the user asked for a folder called `/etc` — who decides whether to run it?"* (Answer: **Your code!**)

---

### `05e-complete-tool-loop.js` — Step 4: Send the result back & get the final answer
- **Teaches:** Putting the full 4-step conversation together: `user` -> `assistant (tool_calls)` -> `tool (tool_call_id + content)` -> `assistant (final text)`.

```js
// Run: node --env-file=.env 05e-complete-tool-loop.js
import { readdirSync } from "node:fs";
import { callLLM } from "./02a-llm-helper.js";

function list_files(input) {
  return readdirSync(input.path).join("\n");
}

const tools = [
  {
    type: "function",
    function: {
      name: "list_files",
      description: "List the names of the files in a folder.",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string", description: "The folder to look in" },
        },
        required: ["path"],
      },
    },
  },
];

// Step 1: send question + tool menu
const messages = [{ role: "user", content: "What files are in my marks-app folder?" }];

// Step 2: model asks for a tool
const reply = await callLLM(messages, tools);
messages.push(reply); // MUST push this before the tool result!

if (!reply.tool_calls) {
  console.log(reply.content);
  process.exit();
}

// Step 3: OUR code runs the tool
const toolCall = reply.tool_calls[0];
const input = JSON.parse(toolCall.function.arguments);
const result = list_files(input);

messages.push({
  role: "tool",
  tool_call_id: toolCall.id, // links this result to the model's request
  content: result,
});

// Step 4: send the full history back for the final answer
const finalAnswer = await callLLM(messages, tools);
console.log(finalAnswer.content);
```
- **Student challenge:** Add a second tool `read_file` using `readFileSync(input.path, "utf8")` from `node:fs`, dispatch by `toolCall.function.name`, and ask `"What is inside marks-app/marks.js?"`. *(Bonus: watch the model spot the `i = 1` bug!)*

---

## Part 3: Transfer Plan for Your New Project

When you copy these into a new repo, this folder layout keeps everything clean and predictable for students:

```text
agents-basics-for-students/
├── .env.openrouter.example
├── .env.ollama.example
├── .gitignore                 # ignore .env and node_modules
├── package.json               # { "type": "module", "engines": { "node": ">=20.6" } }
├── 00a-read-env.js
├── 00b-object-to-text.js
├── 00c-nested-object.js
├── 01a-first-request.js
├── 01b-pick-the-answer.js
├── 01c-handle-errors.js
├── 01d-ask-from-terminal.js
├── 02a-llm-helper.js
├── 02b-use-helper.js
├── 03a-model-forgets.js
├── 03b-model-remembers.js
├── 03c-mini-chat-loop.js
├── 04a-one-system-prompt.js
├── 04b-compare-roles.js
├── 04c-json-output.js
├── 05a-just-the-tool.js
├── 05b-describe-the-tool.js
├── 05c-model-requests-tool.js
├── 05d-run-the-request.js
├── 05e-complete-tool-loop.js
└── marks-app/                 # copy directly from this project!
```

### Suggested classroom pacing (one 90-minute session)

| Time | Stage | API calls if run once | Classroom tip |
|---|---|---|---|
| 0–15 min | Stage 0 (`00a`–`00c`) | 0 | Do this before anyone creates an API key |
| 15–30 min | Stage 1 (`01a`–`01d`) | 4 | Have students print `data` once and point at `choices[0].message.content` |
| 30–40 min | Stage 2 (`02a`–`02b`) | 1 | Ask students: "Why do we return `message` instead of `message.content`?" (teaser for Stage 5) |
| 40–55 min | Stage 3 (`03a`–`03c`) | ~6 | Watch the whole class laugh when `03a` forgets their name |
| 55–70 min | Stage 4 (`04a`–`04c`) | 5 | Live-code one funny system prompt suggested by a student |
| 70–90 min | Stage 5 (`05a`–`05e`) | 4 | Pause after `05c`! Make students say out loud: "Nothing ran yet!" |

**Total API calls for the whole lesson:** ~20 requests (fits comfortably inside OpenRouter's 50/day free tier, with room for retries!).

### Homework idea using `marks-app/`
1. Copy `marks-app/` as-is (keep the `i = 1` bug in `marks.js`!).
2. Give students a starter prompt: *"Build an agent with `list_files` and `read_file` that inspects `marks-app/` and tells you why `node --test` fails."*
3. That naturally bridges Lecture 1 (single tool call) into Lecture 2 (an agent loop with multiple tool calls)!
