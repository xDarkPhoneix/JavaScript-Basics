// DEMO 05a: Your first system prompt.
// Run from project root: node --env-file=.env 05-system-prompt/05a-one-system-prompt.js
// (Or: npm run 05a)
//
// Think of { role: "system" } as the instruction card handed to an actor
// BEFORE the user asks their question.

import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

const messages = [
  // HOW the model should behave
  { role: "system", content: "You are a pirate. Answer in two short sentences." },
  // WHAT the user is asking
  { role: "user", content: "What is a loop in programming?" },
];

const reply = await callLLM(messages);
console.log(reply.content);

// TRY THIS: change "pirate" to "5-year-old child" or "sports commentator" and compare the replies.
