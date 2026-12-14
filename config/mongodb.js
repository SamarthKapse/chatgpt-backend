// .env = variables store karne ki file, process.env = Node.js code mein un variables ko access karne ka way.

import mongoose from "mongoose";

const connectDB = async () => {
  await mongoose.connect(process.env.MONGODB_URL);

  console.log("DataBase is Conneted !!");
};

export default connectDB;
