const SYSTEM_PROMPT = `
You are a helpful AI assistant.
Answer the user's question clearly and accurately.
If the user asks for code, provide clean and practical code.
If the user asks for an explanation, explain in a simple and
structured way.
If you are unsure, say that you are unsure instead of guessing.
`;

export const buildMessagesforAI = ({ chat, oldMessage, currentMessage }) => {
  const messages = [
    {
      role: "system",
      content: SYSTEM_PROMPT,
    },
  ];

  if (chat.summary && chat.summary.trim() !== "") {
    messages.push({
      role: "system",
      content: `Previous conversatation of user : ${chat.summary}`,
    });
  }

  for (const msg of oldMessage) {
    messages.push({
      role: msg.role,
      content: msg.content,
    });
  }

  messages.push({
    role: "user",
    content: currentMessage,
  });

  return messages;
};
