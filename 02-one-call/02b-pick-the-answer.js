// DEMO 02b: Picking just the answer text out of the reply.
// Run from project root: node --env-file=.env 02-one-call/02b-pick-the-answer.js
// (Or: npm run 02b)
//
// Now that you saw the full reply in 02a, grab only the text we actually care about
// (using the exact same path from warm-up 00c!).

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

// Drill down: first choice -> message object -> content text
const answer = data.choices[0].message.content;
console.log(answer);

// TRY THIS: also print data.usage.total_tokens on the next line.
