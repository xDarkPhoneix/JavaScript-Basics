// DEMO 01a: Your first API call (GET = ask the server for data).
// Run from project root: node 01-api-basics/01a-get-request.js
// (Or: npm run 01a) — No API key needed! (Needs internet access.)
//
// Here we ask JSONPlaceholder (a free fake REST API for practice)
// for post #1 and print the reply.

const url = "https://jsonplaceholder.typicode.com/posts/1";

// GET is the default method in fetch(), so we don't even need headers or a body.
const response = await fetch(url);

// Check the response metadata first
console.log("Status:", response.status, "| OK?", response.ok);
console.log("Content-Type header:", response.headers.get("content-type"));

// Unpack the JSON text in the response body into a JS object
const data = await response.json();

console.log("\nResponse body:");
console.log(JSON.stringify(data, null, 2));

console.log("\nJust the title:", data.title);

// TRY THIS: change /posts/1 to /users/1 and print data.name and data.email.
