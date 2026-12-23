// DEMO 05b: Same question, three different system prompts.
// Run from project root: node --env-file=.env 05-system-prompt/05b-compare-roles.js
// (Or: npm run 05b)
//
// Notice we NEVER change the user question — only the system message changes!

import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

const question = "What is a loop in programming?";

const roles = [
  "You are a strict teacher. Never give the answer. Ask one question that makes the student think.",
  "Explain using only a cooking analogy in 2 sentences.",
  "Explain using at most 5 words.",
];

// Loop through each instruction and ask the exact same question.
for (const systemPrompt of roles) {
  const reply = await callLLM([
    { role: "system", content: systemPrompt },
    { role: "user", content: question },
  ]);

  console.log("SYSTEM:", systemPrompt);
  console.log("MODEL: ", reply.content);
  console.log("----------------------------------------");
}

// TRY THIS: add a 4th item to the roles array, like "Answer only as a haiku."
