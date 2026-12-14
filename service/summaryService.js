/*

User ki purani conversation ko summarize karna aur us summary ko database mein save karna, taaki AI ko baar-baar saare purane messages bhejne ki zarurat na pade.

*/

import Chat from "../Model/chatSchema.js";
import Message from "../Model/messageSchema.js";
import User from "../Model/userSchema.js";
import { generateAIResponse } from "../service/aiRouterService.js";

const SUMMARY_CHUNK_SIZE = 20;

export const updateSummaryifNeeded = async (chatId) => {
  const chat = await Chat.findById(chatId);

  if (!chat) {
    return;
  }

  const unsummarizedCount =
    chat.messageCount - chat.summarizedTillMessageNumber;

  if (unsummarizedCount < SUMMARY_CHUNK_SIZE) {
    return;
  }

  const messagesToSummarize = await Message.find({
    chatId: chat._id,
  })
    .sort({ createdAt: 1 })
    .skip(chat.summarizedTillMessageNumber)
    .limit({ SUMMARY_CHUNK_SIZE });

  if (messagesToSummarize.length === 0) return;

  const summaryMessages = [
    {
      role: "system",
      content:
        "Summarize the conversation. Keep important context, " +
        "user goals, decisions, and unresolved doubts. " +
        "Do not add extra information.",
    },
    {
      role: "user",
      content: `Previous Summary : ${chat.summary} || "No previous Summary yet.`,
    },
    ...messagesToSummarize.map((msg) => ({
      role: msg.role,
      content: msg.content,
    })),
    {
      role: "user",
      content: "Summarize the above conversation !!",
    },
  ];

  const { aiReply, usage } = await generateAIResponse({
    model: chat.model || process.env.DEFAULT_AI_MODEL,
    messages: summaryMessages,
  });

  chat.summary = aiReply;
  chat.summaryUpdatedAt = new Date();
  chat.summarizedTillMessageNumber =
    chat.summarizedTillMessageNumber + messagesToSummarize.length;

  chat.usage.promptTokens = chat.usage.promptTokens + usage.promptToken;
  chat.usage.completionTokens =
    chat.usage.completionTokens + usage.completionTokens;
  chat.usage.totalTokens = chat.usage.totalTokens + usage.totalTokens;

  await chat.save();

  /* 
  User vs user
   - User (capital U) = Mongoose Model. Iske through MongoDB mein data search karte hain.
   - user (small u) = Variable. Ismein database se mila hua user document store hota hai.
*/
  const user = await User.findById(chat.userId);

  if (user) {
    user.usage.tokenUsed = user.usage.tokenUsed + usage.totalTokens;
    user.usage.totalTokenUsed = user.usage.totalTokenUsed + usage.totalTokens;

    await user.save();
  }
};

/*

User = Database se data laane wala model.

user = Database se aaya hua data.

*/
