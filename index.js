// process.env is used to access environment variables, like passwords, API keys, or configuration values, without writing them directly in the code

import "dotenv/config";
import express from "express";
import connectDB from "./config/mongodb.js";
import router from "./routes/userRouter.js";
import msgRouter from "./routes/messageRouter.js";
import cookieParser from "cookie-parser";
import chatRouter from "./routes/chatRouter.js";

const app = express();

// app.use("/", (req, res) => {
//   res.json("Hello Ji !!");
// });

app.use(express.json());
app.use(cookieParser());

app.use("/user", router);
app.use("/chat", chatRouter);
app.use("/msg", msgRouter);

const startServer = async () => {
  // Database fails while starting server → no req/res, because no request exists.
  // Database fails while processing a request → use res.status(500)... to tell the client.

  try {
    await connectDB();

    app.listen(process.env.PORT, () => {
      console.log("Server is listening at 3000 Port !!");
    });
  } catch (err) {
    console.log(err);
  }
};

await startServer();
