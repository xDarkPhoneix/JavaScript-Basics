// HELPER 03a: Demo 02 wrapped inside one reusable function.
// Other demos import this file instead of copy-pasting fetch() every time.
//
// Inputs:
//   messages -> the list of chat messages to send
//   tools    -> (optional) list of tool descriptions, used only in Stage 06
// Output:
//   returns the FULL message object (e.g. { role: "assistant", content: "..." }),
//   NOT just .content, so Stage 06 can also read reply.tool_calls.

export async function callLLM(messages, tools) {
  const response = await fetch(process.env.LLM_URL, {
    method: "POST",
    headers: {
      "Authorization": "Bearer " + process.env.LLM_API_KEY,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: process.env.LLM_MODEL,
      messages,
      // When tools is undefined, JSON.stringify automatically leaves it out.
      tools,
    }),
  });

  const data = await response.json();

  // If the server returned an error instead of choices, print it and stop.
  if (!response.ok || !data.choices) {
    console.log("Request failed! Status:", response.status);
    console.log(data);
    process.exit(1);
  }

  return data.choices[0].message;
}
