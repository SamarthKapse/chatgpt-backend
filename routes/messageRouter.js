import express from "express";
import authUsers_middleware from "../middlewares/authUsers_middleware.js";

import { readMsg, sendMsg } from "../controller/messageController.js";

const msgRouter = express.Router();

msgRouter.use(authUsers_middleware);

msgRouter.get("/:chatID", readMsg);
msgRouter.post("/:chatID", sendMsg);
msgRouter.post("/", sendMsg);

export default msgRouter;
