import jwt from "jsonwebtoken";
import User from "../Model/userSchema.js";

const authUsers_middleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if(!token) {
      return res.status(401).json({
        message : "Please Login !!"
      })
    }

    const payload = jwt.verify(token, process.env.Secret_key);

    const existingUser = await User.findById(payload.id).select("-password");

    if (!existingUser) {
      return res.status(404).json({
        message: "User not found !!",
      });
    }

    req.user = existingUser

    next();

  } catch (err) {
    console.log(err);

    res.status(500).json("Internal Server Error !!");
  }
};

export default authUsers_middleware;
