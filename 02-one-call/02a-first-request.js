// DEMO 02a: An LLM call is just a normal HTTP POST request.
// Run from project root: node --env-file=.env 02-one-call/02a-first-request.js
// (Or: npm run 02a)
//
// Here we send one question and print the ENTIRE raw reply from the server,
// so you can see everything that comes back.

const response = await fetch(process.env.LLM_URL, {
  method: "POST", // POST means "we are sending data to the server"
  headers: {
    // Prove who we are using the key from .env
    "Authorization": "Bearer " + process.env.LLM_API_KEY,
    // Tell the server the body is JSON text
    "Content-Type": "application/json",
  },
  // Pack our JS object into JSON text (just like warm-up 00b!)
  body: JSON.stringify({
    model: process.env.LLM_MODEL,
    messages: [{ role: "user", content: "Say hi in 5 words." }],
  }),
});

// Unpack the reply text into a JS object
const data = await response.json();

// null, 2 tells JSON.stringify to indent nicely with 2 spaces
console.log(JSON.stringify(data, null, 2));

// TRY THIS: change "Say hi in 5 words." to your own question and find usage.total_tokens in the output.
