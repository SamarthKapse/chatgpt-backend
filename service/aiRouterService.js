// import means we're bringing something from another file.
import aiRouter from "../config/aiRouter.js";

// AI ko Message bhejega aur replay humko return karke dega.

// Important: { model, messages } is JavaScript object destructuring. It doesn't create a new model or new messages; it extracts those properties from the input object.

export const generateAIResponse = async ({ model, messages }) => {
  /*

aiRouter.chat.completions.create() sends a chat-completion request to AIRouter.

await waits until the request finishes and a response arrives.

completion stores the response returned by AIRouter.
  
*/
  const completion = await aiRouter.chat.completions.create({
    model,
    messages,
  });
  const aiReply = completion.choices[0]?.message?.content;

  if (typeof aiReply !== "string" || !aiReply.trim()) {
    throw new Error("A.I Response is empty");
  }

  const promptToken = completion.usage?.prompt_tokens ?? 0;
  const completionTokens = completion.usage?.completion_tokens ?? 0;

  /*

  completion.usage = {
  prompt_tokens: 25 -----> tumne jo bheja, uske tokens
  completion_tokens: 12 -----> AI ne jo reply diya, uske tokens
  total_tokens: 37 -------> dono ka total.
}

  */

// Meaning:  "??" Left side ki value null ya undefined hai toh right side use karo.

  return {
    aiReply,
    usage: {
      promptToken,
      completionTokens,
      totalTokens:
        completion.usage?.total_tokens ?? promptToken + completionTokens,
    },
  };
};
