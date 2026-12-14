import Message from "../Model/messageSchema.js";
import chat from "../Model/chatSchema.js";
import mongoose from "mongoose";
import Chat from "../Model/chatSchema.js";
import aiRouter from "../config/aiRouter.js";
import {
  restUsageIfNeed,
  hasTokenLimitReached,
  addUserTokenUsage,
} from "../utils/userUsage.js";
import {buildMessagesforAI} from '../utils/chatContext.js'
import { addChatTokenUsage } from "../utils/tokenUsage.js";
import { generateAIResponse } from "../service/aiRouterService.js";
import { updateSummaryifNeeded } from "../service/summaryService.js";

/*

chatContext.js –--> How previous messages and summaries are combined.
summaryService.js –--> How old messages are summarized and saved.
userUsage.js –--> How token limits and usage calculations work.

*/
// Chat ke saare messages fetch karne ke liye controller

export const readMsg = async (req, res) => {
  try {
    // URL se chat ki ID nikal rahe hain
    // Example: /chat/123/messages mein chatID = 123

    const { chatID } = req.params;

    // Check kar rahe hain ki ye chat exist karti hai
    // aur isi logged-in user ki hai ya nahi

    const userChat = await chat.findOne({
      _id: chatID,
      userId: req.user._id,
    });

    // Agar chat nahi mili ya kisi aur user ki hai,
    // toh 404 Not Found response bhej do

    if (!userChat) {
      return res.status(404).json("Chat not Found !!");
    }

    // Is chat ka sabse purana message fetch karo
    // createdAt: 1 ka matlab ascending order (oldest first)

    const userMessage = await Message.find({
      chatId: chatID,
    }).sort({ createdAt: 1 });

    res.status(200).json({
      message: "Message Featched Succesfully !!",
      userMessage,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

// Naya message send aur save karne ke liye controller

export const sendMsg = async (req, res) => {
  try {
    const { chatID } = req.params;
    const { content, model } = req.body;

    // 1. Validate Message Content

    if (!content || content.trim() == "") {
      return res.status(404).json({
        message: "Message Content should be required !!",
      });
    }

    await restUsageIfNeed(req.user);

    if (hasTokenLimitReached(req.user)) {
      return res.status(429).json({
        messages: "Token limit is reached try letter !!",
        usage: req.user.usage,
      });
    }

    let chat;

    // 2. Existing chat case

    if (chatID) {
      // Check valid MongoDB ObjectId

      // Check 1: Kya chatId ka format valid hai?

      if (!mongoose.Types.ObjectId.isValid(chatID)) {
        return res.status(404).json({
          message: "Chat is not found !!",
        });
      }

      // Check 2: Kya chat database mein exist karti hai?

      chat = await Chat.findOne({
        userId: req.user._id,
        _id: chatID,
      });
    } else {
      if (!model) {
        return res.status(400).json({
          message: "You are not seleted Model !!",
        });
      }

      chat = await Chat.create({
        userId: req.user._id,
        model,
        topic: content.trim().slice(0, 40),
      });
    }

    const oldMessage = await Message.find({
      chatId: chat._id,
    })
      .sort({ createdAt: 1 })
      .skip(chat.summarizedTillMessageNumber);

    const messagesForAI = buildMessagesforAI({
      chat,
      oldMessage,
      currentMessage: content.trim(),
    });

    const { aiReply, usage } = await generateAIResponse({
      model: process.env.AI_MODEL,
      messages: messagesForAI,
    });

    // 3. Save your User's Messsage

    // chatId request se aa sakti hai; chat._id us chat document ki ID hai jo database se mili hai. Isi liye tere current code mein chat._id use karna sensible hai.

    const userMessage = await Message.create({
      userId: req.user._id,
      chatId: chat._id,
      role: "user",
      content: content.trim(),
    });

    // 4. Save Assistant  Message

    const assistantMessage = await Message.create({
      userId: req.user._id,
      chatId: chat._id,
      role: "assistant",
      content: aiReply,
      usage,
    });

    // 5. Update chat information

    chat.messageCount = chat.messageCount + 2;

    if (chat.topic == "New Chat") {
      chat.topic == content.trim().slice(0, 40);
    }

    await chat.save();

    await addChatTokenUsage(chat, usage);
    await addUserTokenUsage(req.user, usage.totalTokens);

    // 6. Send Response

    res.status(201).json({
      message: "Message Sent Succesfully !!",
      chatID: chat._id,
      userMessage,
      reply: aiReply,
      usage,
      assistantMessage,
    });

    updateSummaryifNeeded(chat._id);
  } catch (error) {
    console.log("semd error Message: ", error);

    if (error.status && error.status >= 400 && error.status < 500) {
      return res.status(error.status).json({
        message: error.message,
      });
    }
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

/*

const messagesForAI = [
  { role: "user", content: "What is Node.js?" },
  { role: "assistant", content: "Node.js is..." },
  { role: "user", content: "Give me an example" }
];

*/

// export const sendMsg = async (req, res) => {
//   try {
//     // URL se chat ki ID nikal rahe hain
//     const { chatID } = req.params;

//     // Frontend se bheja gaya message content nikal rahe hain
//     // Example: { "content": "Hello AI" }
//     const { content } = req.body;

//     // IMPORTANT:
//     // Agar chat nahi mili, toh message save nahi karna chahiye

//     if (!content || content.trim() == "") {
//       return res.status(404).json({
//         message: "Input is Invalid !!",
//       });
//     }

//     const userChat = await chat.findOne({
//       _id: chatID,
//       userId: req.user._id,
//     });

//     // User ka message database mein save kar rahe hain

//     if (!userChat) {
//       return res.status(404).json({
//         message: "Chat not Found !!",
//       });
//     }

//     // User ka message database mein save kar rahe hain

//     const userMessage = await Message.create({
//       userId: req.user._id,
//       chatId: chatID,
//       role: "user",
//       content: content,
//     });

//     // Abhi real AI API connect nahi ki hai,
//     // isliye testing ke liye dummy reply use kar rahe hain

//     const dummyReply = "Mai ekdam Mast hu !!";

//     // AI ka reply bhi database mein save kar rahe hain

//     const AI_Message = await Message.create({
//       userId: req.user_id,
//       chatId: chatID,
//       role: "assistant",
//       content: content,
//     });

//     res.status(200).json({
//       message: dummyReply,
//     });
//   } catch (error) {}
// };
