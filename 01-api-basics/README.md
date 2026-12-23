# API Basics — Parts of an HTTP API Call

Before calling an AI model in `02-one-call/`, let's practice with a **free public JSON API** ([JSONPlaceholder](https://jsonplaceholder.typicode.com)) that needs **no API key**.

Once you understand these scripts, you already know how to call almost any API on the internet—including OpenAI, Ollama, weather APIs, and payment APIs.

---

## Run the examples

From the project root (no `.env` or API key required, just internet access):

```bash
npm run 01a   # GET: fetch a post
npm run 01b   # POST: send JSON data
npm run 01c   # Handle a 404 error with response.ok
npm run 01d   # TODO: fetch live weather with your own API key
```

*(Or run directly with `node 01-api-basics/01a-get-request.js`, etc.)*

---

## The big picture

Every API call has two halves:

```text
Your Code (Client) ──[ Request  ]──► Server (API)
Your Code (Client) ◄──[ Response ]── Server (API)
```

Think of it like **sending a letter**:
- The **URL** is the mailing address.
- The **Method** is the instruction on the outside ("Please send me info" vs. "Here is new data").
- The **Headers** are the labels on the envelope (who sent it, what format is inside).
- The **Body** is the actual letter inside the envelope.

---

## Parts of a Request (what you send)

```js
const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    title: "My first POST request",
    body: "Hello from Node.js!",
    userId: 1,
  }),
});
```

### 1. URL (Endpoint)
The address of the server and the specific resource you want.

```text
https://jsonplaceholder.typicode.com/posts?userId=1
└───────────────┬──────────────────┘└──┬──┘└───┬───┘
             Base URL                 Path  Query params (optional filters)
```

- **Base URL**: which server you are talking to.
- **Path**: which resource on that server (`/posts`, `/posts/1`, `/users/1`).
- **Query parameters** *(optional)*: extra filters after `?` (e.g., `?userId=1` means "only posts by user 1").

### 2. Method
Tells the server **what action** you want to perform. The most common ones:

| Method | Meaning | Has a body? | Example |
| --- | --- | --- | --- |
| `GET` | Read / fetch data | Usually **no** | Get post #1 |
| `POST` | Send / create data | **Yes** | Create a new post, or ask an LLM a question |
| `PUT` / `PATCH` | Update existing data | **Yes** | Edit a post's title |
| `DELETE` | Remove data | Usually **no** | Delete post #1 |

In `fetch()`, the default method is `GET`.

### 3. Headers
Key-value pairs that carry **metadata** (extra information *about* the request, not the main data itself).

Common headers you will see:

| Header | What it does |
| --- | --- |
| `Content-Type` | Tells the server what format your body is in (e.g., `"application/json"`). |
| `Authorization` | Proves who you are, usually with a token/key (e.g., `"Bearer YOUR_API_KEY"`). |
| `Accept` | Tells the server what format you want back (often `"application/json"`). |

### 4. Body
The **actual data (payload)** you are sending to the server.

- Because HTTP sends text over the network, JavaScript objects must be converted to a JSON string using `JSON.stringify(...)` (just like `00-warmup/00b-object-to-text.js`!).
- `GET` requests normally **do not** have a body.
- `POST`, `PUT`, and `PATCH` requests usually **do** have a body.

---

## Parts of a Response (what the server sends back)

When the server finishes handling your request, it replies with its own three parts:

### 1. Status Code (`response.status` & `response.ok`)
A 3-digit number telling you what happened:

| Code | Meaning |
| --- | --- |
| `200` | **OK** — request succeeded (`GET` worked) |
| `201` | **Created** — something new was created (`POST` worked) |
| `400` | **Bad Request** — your request/body had a mistake |
| `401` | **Unauthorized** — missing or wrong API key |
| `404` | **Not Found** — that URL/item doesn't exist |
| `429` | **Too Many Requests** — you hit a rate limit |
| `500` | **Internal Server Error** — something broke on the server's side |

- `response.ok` is a handy shortcut: `true` for status `200–299`, `false` for everything else.
- Watch out: `fetch()` does **not** automatically throw an error on `404` or `500`, so always check `if (!response.ok)`.

### 2. Response Headers (`response.headers`)
Metadata from the server—for example, `response.headers.get("content-type")` tells you whether the reply is JSON, HTML, or plain text. Servers also sometimes send rate-limit counters here.

### 3. Response Body (`await response.json()`)
The actual data returned by the server. `await response.json()` reads the JSON text and turns it back into a normal JavaScript object (like `JSON.parse`).

---

## Your Turn (TODO): Weather API (`01d-weather-todo.js`)

Ready to use a **real API key** before moving to LLMs? Follow the full step-by-step guide in [`01d-weather-todo.md`](./01d-weather-todo.md) and complete [`01d-weather-todo.js`](./01d-weather-todo.js):

1. Get a free API key from [OpenWeatherMap](https://openweathermap.org/).
2. Add `WEATHER_API_KEY=your-key-here` to your `.env` file.
3. Fetch live weather for Indian cities (`Mumbai`, `New Delhi`, `Bengaluru`, `Chennai`, etc.) using query params (`q`, `appid`, `units=metric`), check `response.ok`, and print the city, temperature, and condition.
4. Run it with `npm run 01d`.

---

## Bridge to `02-one-call/`

Compare `01b-post-request.js` with `02-one-call/02a-first-request.js`:

| Part | Free JSON API (`01b-post-request.js`) | LLM API (`02a-first-request.js`) |
| --- | --- | --- |
| **URL** | `https://jsonplaceholder.typicode.com/posts` | `process.env.LLM_URL` |
| **Method** | `POST` | `POST` |
| **Headers** | `Content-Type: application/json` | `Content-Type: application/json` **+ `Authorization: Bearer ...`** |
| **Body** | `{ title, body, userId }` | `{ model, messages }` |
| **Reply** | `{ id, title, body, userId }` | `{ choices: [{ message: { content } }], usage, ... }` |

An AI model call is **not** magic—it's just a normal `POST` request with one extra header (`Authorization`) and a different JSON shape!
