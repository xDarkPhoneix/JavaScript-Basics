// DEMO 01b: Sending data to an API (POST = create / send something).
// Run from project root: node 01-api-basics/01b-post-request.js
// (Or: npm run 01b) — No API key needed! (Needs internet access.)
//
// Notice how this looks almost IDENTICAL to calling an LLM in 02-one-call!
// The only extra thing an LLM needs is an Authorization header with your API key.

const url = "https://jsonplaceholder.typicode.com/posts";

const response = await fetch(url, {
  // 1. Method: what action we want to do
  method: "POST",

  // 2. Headers: notes ABOUT our request (metadata)
  headers: {
    // Tell the server that our body is formatted as JSON text
    "Content-Type": "application/json",
  },

  // 3. Body: the actual data we are sending, packed into JSON text
  body: JSON.stringify({
    title: "My first POST request",
    body: "Hello from Node.js!",
    userId: 1,
  }),
});

console.log("Status:", response.status, "| OK?", response.ok);

const data = await response.json();
console.log("\nServer replied with:");
console.log(JSON.stringify(data, null, 2));

// TRY THIS: change title/body to your own message and run again.
// Note: JSONPlaceholder is a fake API, so it pretends to save your post and returns id: 101.
