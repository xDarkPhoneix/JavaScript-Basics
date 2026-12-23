// DEMO 06c: Stop at Step 2 — prove the model does NOT run your tool!
// Run from project root: node --env-file=.env 06-tool-call/06c-model-requests-tool.js
// (Or: npm run 06c)
//
// BIG IDEA: calculator doesn't even EXIST in this file!
// The model only sends back a JSON ticket (reply.tool_calls) ASKING us to run it.

import { callLLM } from "../03-llm-helper/03c-llm-helper.js";

const tools = [
  {
    type: "function",
    function: {
      name: "calculator",
      description: "Add, subtract, multiply, or divide two numbers.",
      parameters: {
        type: "object",
        properties: {
          a: { type: "number", description: "The first number" },
          b: { type: "number", description: "The second number" },
          operation: {
            type: "string",
            enum: ["add", "subtract", "multiply", "divide"],
            description: "The math operation to perform",
          },
        },
        required: ["a", "b", "operation"],
      },
    },
  },
];

// Step 1: send the user question AND the tool menu.
const reply = await callLLM(
  [{ role: "user", content: "What is 347 multiplied by 89? Use the calculator tool." }],
  tools,
);

// Step 2: look at what the model sent back.
console.log("Model replied:");
console.log(JSON.stringify(reply, null, 2));
console.log("\nNotice: calculator does NOT even exist in this file yet — nothing ran!");

// TRY THIS: look closely at tool_calls[0].function.arguments — is it an object or a string?
