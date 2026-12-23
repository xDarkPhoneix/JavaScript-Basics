// DEMO 02d: Asking any question from the terminal.
// Run from project root: node --env-file=.env 02-one-call/02d-ask-from-terminal.js "Why is the sky blue?"
// (Or: npm run 02d -- "Why is the sky blue?")
//
// process.argv is the list of words typed in the terminal:
//   [0] = node, [1] = script path, [2] = your first argument.

// Use the terminal argument if given, otherwise fall back to a default question.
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
if (!response.ok || !data.choices) {
  console.log("Request failed! Status:", response.status);
  console.log(data);
  process.exit(1);
}

console.log("Q:", question);
console.log("A:", data.choices[0].message.content);

// TRY THIS: ask 3 different questions from the terminal without editing this file.
