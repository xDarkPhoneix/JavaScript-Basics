// DEMO 06c: Stop at Step 2 — prove the model does NOT run your tool!
// Run from project root: node --env-file=.env 06-tool-call/06c-model-requests-tool.js
// (Or: npm run 06c)
//
// BIG IDEA: list_files doesn't even EXIST in this file!
// The model only sends back a JSON ticket (reply.tool_calls) ASKING us to run it.

import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

const tools = [
  {
    type: "function",
    function: {
      name: "list_files",
      description: "List the names of the files in a folder.",
      parameters: {
        type: "object",
        properties: {
          path: { type: "string", description: "The folder to look in" },
        },
        required: ["path"],
      },
    },
  },
];

// Step 1: send the user question AND the tool menu.
const reply = await callLLM(
  [{ role: "user", content: "What files are in my marks-app folder?" }],
  tools,
);

// Step 2: look at what the model sent back.
console.log("Model replied:");
console.log(JSON.stringify(reply, null, 2));
console.log("\nNotice: list_files does NOT even exist in this file yet — nothing ran!");

// TRY THIS: look closely at tool_calls[0].function.arguments — is it an object or a string?
