import mongoose from "mongoose";

// we created new object using schema constructor

// _id is created automatically by Mongoose/MongoDB. userId is a field I create myself, and ref: "User" tells Mongoose that the ObjectId stored in userId refers to the User model's _id.

const chatSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  topic: {
    type: String,
    default: "New Chat"
  },

  model: {
    type: String,
    required: true
  },

  summary: {
    type: String,
    default: ""
  },

  summaryUpdatedAt: {
    type: Date,
    default: null
  },

  summarizedTillMessageNumber: {
    type: Number,
    default: 0
  },

  messageCount: {
    type: Number,
    default: 0
  },

  usage: {
    promptTokens: {
      type: Number,
      default: 0
    },

    completionTokens: {
      type: Number,
      default: 0
    },

    totalTokens: {
      type: Number,
      default: 0
    }
  }
}, { timestamps: true });

chatSchema.index({ userId: 1, updatedAt: -1 });

const Chat = mongoose.model("Chat", chatSchema);

export default Chat;