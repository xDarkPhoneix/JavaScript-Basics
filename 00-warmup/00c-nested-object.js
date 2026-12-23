// WARM-UP 00c: Reading a deeply nested object (fake LLM reply).
// Run from project root: node 00-warmup/00c-nested-object.js
// (Or: npm run 00c) — No API key or internet needed!
//
// Real LLM APIs always send back data in this nested shape:
// data -> choices (an array) -> [0] (first choice) -> message -> content (the text).

const fakeReply = {
  model: "demo-model",
  choices: [
    {
      index: 0,
      message: {
        role: "assistant",
        content: "A variable is a labeled box that stores a value.",
      },
    },
  ],
};

console.log(fakeReply);

// Walk down the path step by step to grab just the answer text.
console.log(fakeReply.choices[0].message.content);

// TRY THIS: add a second object inside choices with a different message,
// and print fakeReply.choices[1].message.content.
