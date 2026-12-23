// DEMO 06b: Half 2 of a tool — the JSON "menu card" the model sees.
// Run from project root: node 06-tool-call/06b-describe-the-tool.js
// (Or: npm run 06b) — No API key or internet needed!
//
// The model NEVER sees your JavaScript function body.
// It only sees this JSON description telling it what the tool is called,
// what it does, and what inputs it expects.

const listFilesDescription = {
  type: "function",
  function: {
    name: "list_files",
    description: "List the names of the files in a folder.",
    parameters: {
      type: "object",
      properties: {
        path: {
          type: "string",
          description: "The folder to look in",
        },
      },
      required: ["path"], // the model MUST provide "path"
    },
  },
};

console.log("Only THIS JSON is sent to the model:");
console.log(JSON.stringify([listFilesDescription], null, 2));

// TRY THIS: write a second description object called read_file that requires a "path" string.
