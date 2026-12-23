// DEMO 04b: OUR code gives the model memory by keeping one list.
// Run from project root: node --env-file=.env 04-memory/04b-model-remembers.js
// (Or: npm run 04b)
//
// Nothing inside the model changed! We just resend the whole conversation every time.

import { callLLM } from "../03-llm-helper/03c-llm-helper.js";

// One shared array that stores the whole conversation.
const messages = [{ role: "user", content: "My name is Riya." }];

const reply1 = await callLLM(messages);
console.log("Me:    My name is Riya.");
console.log("Model:", reply1.content);

// Save what the model just said, then add our next question to the SAME array.
messages.push(reply1);
messages.push({ role: "user", content: "What is my name?" });

// Now all 3 messages are sent together, so the model can read the name!
const reply2 = await callLLM(messages);
messages.push(reply2);

console.log("\nMe:    What is my name?");
console.log("Model:", reply2.content);
console.log("\nMessages in list now:", messages.length);

// TRY THIS: add a 3rd question ("What was the first thing I told you?") and watch messages.length grow.
