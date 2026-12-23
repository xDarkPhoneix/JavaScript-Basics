// DEMO 02c: Handling errors cleanly instead of crashing.
// Run from project root: node --env-file=.env 02-one-call/02c-handle-errors.js
// (Or: npm run 02c)
//
// If the API key is wrong, the model name is wrong, or you hit a rate limit,
// data.choices will NOT exist. Always check BEFORE reading data.choices[0]!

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

// Check both the HTTP status (response.ok = 200..299) and that choices exists.
if (!response.ok || !data.choices) {
  console.log("Request failed! Status:", response.status);
  console.log(data);
  process.exit(1); // stop the program with an error code
}

console.log(data.choices[0].message.content);

// TRY THIS: temporarily change model to "wrong-model-name" and watch your check catch it.
