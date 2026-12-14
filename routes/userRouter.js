import express from "express";
import { signup , login , profile , logout , deleteUser } from "../controller/userController.js";
import authUsers_middleware from "../middlewares/authUsers_middleware.js";

const router = express.Router();

console.log(router);

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);
router.get("/profile", authUsers_middleware, profile);
router.delete("/:userID" , deleteUser)

export default router;
