// Express is an external npm package, so we install and import it. req and res are request and response objects provided by Express to our route handlers; we don't install or import them separately.

import { Messages } from "openai/resources/chat/completions.js";
import Chat from "../Model/chatSchema.js";
import Message from "../Model/messageSchema.js";

// recentChats : 20 , createChats , singleChat , deleteChat

/*

.select() is a Mongoose method used to decide which fields you want MongoDB to return from the documents.

.find({ userId: req.user._id })  // Find this user's chats
.select("topic updatedAt")       // Return only these fields
.sort({ updatedAt: -1 })         // Newest chats first
.limit(20)                       // Maximum 20 chats

*/

export const recentChats = async (req, res) => {
  try {
    const chats = await Chat.find({
      userId: req.user._id,
    })
      .select("topic updatedAt")
      .sort({ updatedAt: -1 })
      .limit(20);

    res.status(200).json({
      message: "All Chats Fetched Succesfully !!",
      chats,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

export const createChats = async (req, res) => {
  try {
    const { model } = req.body;

    if (!model) {
      return res.status(400).json({
        message: "Model is missing !!",
      });
    }

    const chats = await Chat.create({
      userId: req.user._id,
      model,
    });

    res.status(200).json({
      chatId: chats.id,
      userId: req.user._id,
      model: chats.model,
      topic: chats.topic,
      createdAt: chats.createdAt,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

export const singleChat = async (req, res) => {
  try {
    const { chatID } = req.params;

    const getSingleChat = await Chat.findOne({
      _id: chatID,
      userId: req.user._id,
    });

    if (!getSingleChat) {
      return res.status(404).json({
        message: "Chat is not Found !!",
      });
    }

    res.status(200).json({
      getSingleChat: getSingleChat.topic,
      chatID: getSingleChat._id,
      userId: getSingleChat.userId,
      usage: getSingleChat.usage,
      createdAt: getSingleChat.createdAt,
    });
  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

export const deleteChat = async (req, res) => {
  try {
    const { chatID } = req.params;

    const deleteChat = await Chat.findOne({
      _id: chatID,
      userId: req.user._id,
    });

    console.log("chatID:", chatID);
    console.log("logged-in user ID:", req.user._id);

    if (!deleteChat) {
      return res.status(400).json({
        message: "You are not allowed to this !!",
      });
    }

    await Message.deleteMany({
      chatId: chatID,
    });

    await Chat.deleteOne({
      _id: chatID,
    });

    res.status(200).json({
      "message" : "Chat deleted Succesfully !!"
    })

  } catch (error) {
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};
