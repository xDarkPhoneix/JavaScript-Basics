// WARM-UP 00d: Putting multiple objects inside an array.
// Run from project root: node 00-warmup/00d-array-of-objects.js
// (Or: npm run 00d) — No API key or internet needed!
//
// In LLM apps, a chat conversation is just an array of message objects:
// each object holds one message with a role and content.

const messages = [
  { role: "user", content: "Hi!" },
  { role: "assistant", content: "Hello! How can I help?" },
  { role: "user", content: "What is an array?" },
];

// Read one item by its index (starts at 0).
console.log("First message:", messages[0].content);

// Loop through all objects in the array.
for (const message of messages) {
  console.log(message.role + ":", message.content);
}

// TRY THIS: add one more assistant reply to messages,
// and print the total count with messages.length.
