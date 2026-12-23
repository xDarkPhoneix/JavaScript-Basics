// DEMO 03b: Using our reusable callLLM() helper.
// Run from project root: node --env-file=.env 03-llm-helper/03b-use-helper.js
// (Or: npm run 03b)
//
// Compare how short this file is compared to 02a!

import { callLLM } from "./03a-llm-helper.js";

const reply = await callLLM([
  { role: "user", content: "Explain an array in one short sentence." },
]);

// reply is { role: "assistant", content: "..." }
console.log(reply.content);

// TRY THIS: call callLLM() a second time with a different question and print both answers.
