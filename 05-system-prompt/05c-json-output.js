// DEMO 05c: Asking the model to reply ONLY with JSON.
// Run from project root: node --env-file=.env 05-system-prompt/05c-json-output.js
// (Or: npm run 05c)
//
// System prompts aren't just for fun voices — they let YOUR code read the answer
// as structured data using JSON.parse() (just like warm-up 00b!).

import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

const reply = await callLLM([
  {
    role: "system",
    content: 'Reply ONLY with raw JSON: {"term": "...", "meaning": "..."}. No extra text or markdown.',
  },
  { role: "user", content: "What is a loop in programming?" },
]);

console.log("Raw text from model:", reply.content);

// Use try/catch in case a model adds extra words or ```json fences.
try {
  const obj = JSON.parse(reply.content);
  console.log("Term:   ", obj.term);
  console.log("Meaning:", obj.meaning);
} catch {
  console.log("Model did not return clean JSON. Try running again!");
}

// TRY THIS: add a 3rd field "example" (a 1-line JS example) to the requested JSON and print it.
