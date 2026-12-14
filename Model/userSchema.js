import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minLength: 2,
      maxLength: 15,
    },
    age: {
      type: Number,
      min: 5,
      max: 100,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    usage: {
      tokenUsed: {
        type: Number,
        default: 0,
      },
      tokenLimit: {
        type: Number,
        default: 10000,
      },

      // Date.now() gives a number representing the current time in milliseconds.

      /*
            Date.now()
                ↓
              number
                ↓
            + 5 hours
                ↓
          calculated number
                ↓
      new Date(calculated number)
                ↓
            Date object
            
*/

      resetAt: {
        type: Date,
        default: () => {
          return new Date(Date.now() + 5 * 60 * 60 * 1000);
        },
      },
    },

    totalTokenUsed: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);

export default User;
