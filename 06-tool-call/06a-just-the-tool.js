// DEMO 06a: Half 1 of a tool — just a normal JS function!
// Run from project root: node 06-tool-call/06a-just-the-tool.js
// (Or: npm run 06a) — No API key or internet needed!
//
// There is NO AI here at all. A "tool" is simply a regular JavaScript function
// that lives in your code. Only your code can see or run it.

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

// Call it ourselves first to prove it works.
console.log(calculator({ a: 12, b: 8, operation: "multiply" }));

// TRY THIS: try "add", "subtract", "divide", and dividing by 0.
