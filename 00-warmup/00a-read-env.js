// process.env holds all variables loaded from .env by Node's --env-file flag.
console.log("URL:  ", process.env.LLM_URL);
console.log("Model:", process.env.LLM_MODEL);

// Notice we check IF the key exists instead of printing the secret key itself!
console.log("Key loaded?", Boolean(process.env.LLM_API_KEY));

// TRY THIS: add STUDENT_NAME=YourName to .env, then print "Hello, " + process.env.STUDENT_NAME
console.log("Student Name " + process.env.STUDENT_NAME);
