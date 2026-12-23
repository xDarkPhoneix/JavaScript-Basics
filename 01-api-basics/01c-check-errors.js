// DEMO 01c: Seeing what happens when an API call fails.
// Run from project root: node 01-api-basics/01c-check-errors.js
// (Or: npm run 01c) — No API key needed! (Needs internet access.)
//
// IMPORTANT: fetch() does NOT throw an error for 404 or 500 responses!
// You must check response.ok (true for status 200-299) yourself.

const badUrl = "https://jsonplaceholder.typicode.com/posts/999999";

const response = await fetch(badUrl);

console.log("Status:", response.status, "| OK?", response.ok);

if (!response.ok) {
  console.log("Request failed! The server returned status", response.status);
  process.exit(1);
}

const data = await response.json();
console.log(data);

// TRY THIS: change 999999 to 1 and run again to see the success path.
