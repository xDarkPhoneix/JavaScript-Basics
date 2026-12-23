// DEMO 04a: The model has NO memory between separate calls.
// Run from project root: node --env-file=.env 04-memory/04a-model-forgets.js
// (Or: npm run 04a)
//
// Each call to callLLM() is like calling a stranger who starts from zero.

import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

// Call 1: we tell the model our name.
const reply1 = await callLLM([{ role: "user", content: "My name is Riya." }]);
console.log("Me:    My name is Riya.");
console.log("Model:", reply1.content);

// Call 2: brand new list! The model never sees Call 1, so it forgets.
const reply2 = await callLLM([{ role: "user", content: "What is my name?" }]);
console.log("\nMe:    What is my name?");
console.log("Model:", reply2.content);

// TRY THIS: replace Riya with your own name and predict the second reply before running it.
