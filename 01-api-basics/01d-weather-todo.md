# Weather API TODO — Fetch Live Weather for Indian Cities

In this exercise, you will make your first **real API call with an API key** using [OpenWeatherMap](https://openweathermap.org/) and fetch live weather data for Indian cities.

Code file: [`01d-weather-todo.js`](./01d-weather-todo.js)

---

## What you will practice

- Reading a secret API key from `.env` using `process.env` (see `00a-read-env.js`)
- Building a URL with query parameters (`q`, `appid`, `units`)
- Making a `GET` request with `fetch()` (see `01a-get-request.js`)
- Checking `response.ok` to catch errors like `401` and `404` (see `01c-check-errors.js`)
- Reading nested JSON properties (see `00c-nested-object.js`)

---

## Step 1: Get a free API key

1. Go to **[https://openweathermap.org/](https://openweathermap.org/)** and create a free account.
2. Open **[https://home.openweathermap.org/api_keys](https://home.openweathermap.org/api_keys)** (or click your profile name → **My API keys**).
3. Copy your API key.

> **Note:** Brand-new OpenWeatherMap API keys can take **a few minutes to a couple of hours** to activate. If you get a `401 Unauthorized` right away, wait a bit and try again.

---

## Step 2: Save your key in `.env`

Open `.env` in the project root and add this line (no quotes, no extra spaces):

```env
WEATHER_API_KEY=paste-your-openweathermap-key-here
```

Never hardcode your API key in `.js` files or commit `.env` to Git (`.gitignore` already ignores `.env`).

---

## Step 3: Understand the Weather API URL

Docs: **[https://openweathermap.org/current](https://openweathermap.org/current)**

```text
https://api.openweathermap.org/data/2.5/weather?q=Mumbai&appid=YOUR_KEY&units=metric
└────────────────────┬────────────────────────┘└───┬───┘└──────┬──────┘└─────┬──────┘
                  Endpoint                        City      API key        Units
```

| Query param | What it means | Example |
| --- | --- | --- |
| `q` | City name to look up | `Mumbai`, `New%20Delhi` |
| `appid` | Your OpenWeatherMap API key | `process.env.WEATHER_API_KEY` |
| `units` | Temperature unit (`metric` = °C, `imperial` = °F) | `metric` |

> **Tip:** Always wrap `city` with `encodeURIComponent(city)` so cities with spaces like `"New Delhi"` turn into `New%20Delhi` safely inside the URL.

---

## Step 4: Indian cities to try

Start with `"Mumbai"` (or any of these):

- `"Mumbai"`
- `"New Delhi"` *(great test for `encodeURIComponent`)*
- `"Bengaluru"`
- `"Chennai"`
- `"Kolkata"`
- `"Hyderabad"`
- `"Pune"`
- `"Jaipur"`

---

## Step 5: Complete the TODOs in `01d-weather-todo.js`

Open [`01d-weather-todo.js`](./01d-weather-todo.js) and fill in:

1. **TODO 1** — `apiKey` is already read from `process.env.WEATHER_API_KEY`.
2. **TODO 2** — Pick an Indian city (default is `"Mumbai"`).
3. **TODO 3** — Build the `url` string using `encodeURIComponent(city)`, `apiKey`, and `units=metric`.
4. **TODO 4** — Call `await fetch(url)`.
5. **TODO 5** — Check `if (!response.ok)` and print the status code before exiting.
6. **TODO 6** — Parse JSON with `await response.json()`, pretty-print it, and print a short summary.

### Example response shape

The JSON returned by OpenWeatherMap looks roughly like this (values will vary live):

```json
{
  "name": "Mumbai",
  "weather": [
    {
      "description": "haze"
    }
  ],
  "main": {
    "temp": 29.5,
    "humidity": 68
  }
}
```

So to print a summary:

- City: `data.name`
- Temperature (°C): `data.main.temp`
- Condition: `data.weather[0].description`

---

## Step 6: Run your script

From the project root:

```bash
npm run 01d
```

Or directly:

```bash
node --env-file=.env 01-api-basics/01d-weather-todo.js
```

---

## Common errors

| Problem / Status | Likely cause | Fix |
| --- | --- | --- |
| `Missing WEATHER_API_KEY!` | Variable not in `.env` or you ran without `--env-file=.env` | Add `WEATHER_API_KEY=...` to `.env` and run `npm run 01d` |
| `401` | Wrong key, extra spaces, or brand-new key not active yet | Double-check `.env` and wait a few minutes if just created |
| `404` | City name misspelled or not found | Check spelling (e.g., `"Bengaluru"`, `"New Delhi"`) |
| `fetch failed` | No internet connection or blocked network | Check your internet and try again |

---

## Bonus challenges

- Accept the city from the terminal using `process.argv[2]` (default to `"Mumbai"`):
  ```bash
  node --env-file=.env 01-api-basics/01d-weather-todo.js Jaipur
  ```
- Also print `data.main.humidity` and `data.main.feels_like`.
- Switch `units=metric` to `units=imperial` to see °F instead of °C.
- Try a fake city like `"NotARealCity"` to verify your `response.ok` error handling works.
- Add `",IN"` after the city name (e.g., `"Hyderabad,IN"`) to specifically target India when city names exist in multiple countries.
