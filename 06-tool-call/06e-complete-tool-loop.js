// DEMO 06e: The complete 4-step tool call loop!
// Run from project root: node --env-file=.env 06-tool-call/06e-complete-tool-loop.js
// (Or: npm run 06e)
//
// Full message order sent to the model at Step 4:
//   1. { role: "user", content: "..." }
//   2. { role: "assistant", tool_calls: [...] }        <- the model's request
//   3. { role: "tool", tool_call_id, content: "..." }  <- OUR tool's result

import { callLLM } from "../03-llm-helper/03c-llm-helper.js";

function calculator(input) {
  const { a, b, operation } = input;

  if (operation === "add") return String(a + b);
  if (operation === "subtract") return String(a - b);
  if (operation === "multiply") return String(a * b);
  if (operation === "divide") {
    return b === 0 ? "Cannot divide by zero" : String(a / b);
  }
  return "Unknown operation: " + operation;
}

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

// STEP 1: prepare the question and the tool menu.
const messages = [
  { role: "user", content: "What is 347 multiplied by 89? Use the calculator tool." },
];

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
const result = calculator(input);

// Attach tool_call_id so the model knows which request this result answers.
messages.push({
  role: "tool",
  tool_call_id: toolCall.id,
  content: result,
});

// STEP 4: send everything back so the model can write the final answer.
const finalAnswer = await callLLM(messages, tools);
console.log(finalAnswer.content);

// TRY THIS: add a "power" operation (a ** b) to both calculator() and the enum list,
// then ask "What is 7 to the power of 5? Use the calculator tool."
