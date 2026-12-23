// DEMO 06b: Half 2 of a tool — the JSON "menu card" the model sees.
// Run from project root: node 06-tool-call/06b-describe-the-tool.js
// (Or: npm run 06b) — No API key or internet needed!
//
// The model NEVER sees your JavaScript function body.
// It only sees this JSON description telling it what the tool is called,
// what it does, and what inputs it expects.

const calculatorDescription = {
  type: "function",
  function: {
    name: "calculator",
    description: "Add, subtract, multiply, or divide two numbers.",
    parameters: {
      type: "object",
      properties: {
        a: {
          type: "number",
          description: "The first number",
        },
        b: {
          type: "number",
          description: "The second number",
        },
        operation: {
          type: "string",
          enum: ["add", "subtract", "multiply", "divide"],
          description: "The math operation to perform",
        },
      },
      required: ["a", "b", "operation"], // the model MUST provide all three
    },
  },
};

console.log("Only THIS JSON is sent to the model:");
console.log(JSON.stringify([calculatorDescription], null, 2));

// TRY THIS: add a "power" option to the enum list so the model knows it exists.
