// WARM-UP 00b: Converting between JS objects and JSON text.
// Run from project root: node 00-warmup/00b-object-to-text.js
// (Or: npm run 00b) — No API key or internet needed!
//
// Why do we need this?
// The internet can only send plain text, not JavaScript objects.
// - JSON.stringify() packs a JS object into a text string (before sending).
// - JSON.parse() unpacks a text string back into a JS object (after receiving).

const message = { role: "user", content: "Hello!" };

//show that role can be accesed in json but not in  string

// Step 1: Object -> text
const text = JSON.stringify(message);
console.log("As text:  ", text, "| type:", typeof text);

// Step 2: Text -> object
const backToObject = JSON.parse(text);
console.log("As object:", backToObject.content, "| type:", typeof backToObject);

// TRY THIS: make a student object { name, age, hobby }, stringify it, parse it back, and print hobby.
