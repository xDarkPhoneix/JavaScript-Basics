// DEMO 06d: Step 3 — OUR code runs the tool the model asked for.
// Run from project root: node --env-file=.env 06-tool-call/06d-run-the-request.js
// (Or: npm run 06d)
//
// Here we read reply.tool_calls[0], parse its JSON arguments string into an object,
// and run calculator() ourselves. We have NOT sent the result back to the model yet!

import { callLLM } from "../03-llm-helper/03c-llm-helper.js";

// Half 1: our actual JS function.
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

// Half 2: the description the model sees.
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

const reply = await callLLM(
  [{ role: "user", content: "What is 347 multiplied by 89? Use the calculator tool." }],
  tools,
);

// Sometimes a small model answers directly instead of asking for a tool.
if (!reply.tool_calls) {
  console.log("Model answered directly:", reply.content);
  process.exit();
}

const toolCall = reply.tool_calls[0];

// function.arguments arrives as JSON text (e.g. '{"a":347,"b":89,"operation":"multiply"}'), so parse it!
const input = JSON.parse(toolCall.function.arguments);
console.log("Model asked to run:", toolCall.function.name, "with", input);

// OUR code decides whether to run it, and executes it right here.
const result = calculator(input);
console.log("\nResult from OUR code:", result);

// TRY THIS: think — where in this code would you reject negative numbers or division by 0?
// (Right before calling calculator!)
