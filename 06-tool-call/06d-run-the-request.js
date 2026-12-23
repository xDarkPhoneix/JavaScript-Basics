// DEMO 06d: Step 3 — OUR code runs the tool the model asked for.
// Run from project root: node --env-file=.env 06-tool-call/06d-run-the-request.js
// (Or: npm run 06d)
//
// Here we read reply.tool_calls[0], parse its JSON arguments string into an object,
// and run list_files() ourselves. We have NOT sent the result back to the model yet!

import { readdirSync } from "node:fs";
import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

// Half 1: our actual JS function.
function list_files(input) {
  return readdirSync(input.path).join("\n");
}

// Half 2: the description the model sees.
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

const reply = await callLLM(
  [{ role: "user", content: "What files are in my marks-app folder?" }],
  tools,
);

// Sometimes a small model answers directly instead of asking for a tool.
if (!reply.tool_calls) {
  console.log("Model answered directly:", reply.content);
  process.exit();
}

const toolCall = reply.tool_calls[0];

// function.arguments arrives as JSON text (e.g. '{"path":"marks-app"}'), so parse it!
const input = JSON.parse(toolCall.function.arguments);
console.log("Model asked to run:", toolCall.function.name, "with", input);

// OUR code decides whether to run it, and executes it right here.
const result = list_files(input);
console.log("\nResult from OUR code:\n" + result);

// TRY THIS: think — if the model asked for a secret folder like "/etc",
// where in this code would you block it? (Right before calling list_files!)
