// DEMO 06e: The complete 4-step tool call loop!
// Run from project root: node --env-file=.env 06-tool-call/06e-complete-tool-loop.js
// (Or: npm run 06e)
//
// Full message order sent to the model at Step 4:
//   1. { role: "user", content: "..." }
//   2. { role: "assistant", tool_calls: [...] }      <- the model's request
//   3. { role: "tool", tool_call_id, content: "..." } <- OUR tool's result

import { readdirSync } from "node:fs";
import { callLLM } from "../03-llm-helper/03a-llm-helper.js";

function list_files(input) {
  return readdirSync(input.path).join("\n");
}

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

// STEP 1: prepare the question and the tool menu.
const messages = [{ role: "user", content: "What files are in my marks-app folder?" }];

// STEP 2: the model asks for a tool.
const reply = await callLLM(messages, tools);
messages.push(reply); // IMPORTANT: save the assistant's tool_calls message FIRST!

if (!reply.tool_calls) {
  console.log(reply.content);
  process.exit();
}

// STEP 3: OUR code runs the requested tool.
const toolCall = reply.tool_calls[0];
const input = JSON.parse(toolCall.function.arguments); // text -> object
const result = list_files(input);

// Attach tool_call_id so the model knows which request this result answers.
messages.push({
  role: "tool",
  tool_call_id: toolCall.id,
  content: result,
});

// STEP 4: send everything back so the model can write the final answer.
const finalAnswer = await callLLM(messages, tools);
console.log(finalAnswer.content);

// TRY THIS: add a second tool read_file using readFileSync(input.path, "utf8") from "node:fs",
// pick which function to run using toolCall.function.name, and ask about marks-app/marks.js!
