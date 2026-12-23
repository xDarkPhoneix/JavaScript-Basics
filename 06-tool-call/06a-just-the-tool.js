// DEMO 06a: Half 1 of a tool — just a normal JS function!
// Run from project root: node 06-tool-call/06a-just-the-tool.js
// (Or: npm run 06a) — No API key or internet needed!
//
// There is NO AI here at all. A "tool" is simply a regular JavaScript function
// that lives in your code. Only your code can see or run it.

import { readdirSync } from "node:fs"; // built-in Node function to list a folder

function list_files(input) {
  const names = readdirSync(input.path); // returns an array of file names
  return names.join("\n");               // turn the array into one neat string
}

// Call it ourselves first to prove it works.
console.log(list_files({ path: "marks-app" }));

// TRY THIS: pass "." instead of "marks-app" to list the files in the project root.
