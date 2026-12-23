// DEMO 03b: Importing and calling a function with different parameters.
// Run from project root: node 03-llm-helper/03b-call-function.js
// (Or: npm run 03b) — No API key or internet needed!

import { sayHello, greet } from "./03a-function-params.js";

// 1. Call the simple function (no parameters)
console.log(sayHello());

// 2. Pass both parameters
console.log(greet("Aarav", "Mumbai"));
console.log(greet("Diya", "Bengaluru"));

// 3. Leave the optional second parameter out (city is undefined)
console.log(greet("Kabir"));

// TRY THIS: call greet() with your own name and city.
