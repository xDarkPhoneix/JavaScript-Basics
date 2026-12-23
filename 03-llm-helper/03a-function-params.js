// WARM-UP 03a: Defining reusable functions (first simple, then with parameters).
// Other files import these functions instead of copy-pasting code —
// the exact same pattern used in 03c-llm-helper.js!

// 1. Simple function: no parameters
export function sayHello() {
  return "Hello, World!";
}

// 2. Function with parameters:
//   name -> who to greet
//   city -> (optional) where they are from
export function greet(name, city) {
  if (city) {
    return `Hello ${name} from ${city}!`;
  }
  return `Hello ${name}!`;
}
