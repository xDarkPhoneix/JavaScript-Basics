// DEMO 04c: A mini terminal chatbot (ChatGPT in ~20 lines!).
// Run from project root: node --env-file=.env 04-memory/04c-mini-chat-loop.js
// (Or: npm run 04c)
//
// This is just 04b placed inside a while loop.

import { createInterface } from "node:readline/promises";
import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

// Lets us read lines typed by the user in the terminal.
const rl = createInterface({ input: process.stdin, output: process.stdout });

// Our chat memory lives right here in this array.
const messages = [];

console.log("Type a message (or 'exit' to quit).\n");

while (true) {
  const input = await rl.question("You: ");
  if (!input || input === "exit") break;

  messages.push({ role: "user", content: input });
  const reply = await callLLM(messages);
  messages.push(reply);

  console.log("AI: ", reply.content);
  console.log("(History size:", messages.length, "messages)\n");
}

rl.close();

// TRY THIS: add a "/clear" command that sets messages.length = 0 so the bot forgets everything.
