import User from "../Model/userSchema.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { signupSchema, loginSchema } from "../validators/userValidators.js";
import Chat from "../Model/chatSchema.js";
import Message from "../Model/messageSchema.js";

// login code , signup , logout , profile

const createToken = (id, email) => {
  // Error as a built-in constructor/class used to create error objects.

  if (!process.env.Secret_key) {
    throw new Error("JWT Secret Key is missing !!");
  }

  const token = jwt.sign(
    {
      id,
      email,
    },
    process.env.Secret_key,
    {
      expiresIn: "1h",
    },
  );

  return token;
};

const cookiesOption = {
  httpOnly: true,
  secure: false,
  maxAge: 60 * 60 * 1000,
};

export const signup = async (req, res) => {
  // Mind Map = if the client side errors  handle in the try method

  // Client side error handle this error in catch method

  try {
    /*
    What is result?

    safeParse() returns an object.

    If validation succeeds:

    {
      success: true,
      data: {
        name: "Samarth",
        email: "samarth@gmail.com",
        age: 22,
        password: "Hello@123"
      }
    }

*/

    const result = signupSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: result.error.issues[0].message,
      });
    }

    const { name, email, age, password } = result.data;

    // if (!email || !name || !password) {
    //   return res.status(400).send("Require field are missing");
    // }

    const userEmail = await User.findOne({
      email,
    });

    if (userEmail) {
      return res.status(409).json({
        message: "User Email Alredy Exist !!",
      });
    }

    const hashPassword = await bcrypt.hash(password, 12);

    const userCreated = await User.create({
      name,
      age,
      email,
      password: hashPassword,
    });

    const token = createToken(userCreated._id, email);

    res.cookie("token", token, cookiesOption);

    res.status(201).json({
      message: "User created Succesfully !!",
      name,
      age,
      email,
    });
  } catch (err) {
    console.log("Interanl Server Error !!");
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

export const login = async (req, res) => {
  try {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      res.status(400).json({
        message: result.error.issues[0].message,
      });
    }

    const { email, password } = result.data;

    // if (!email || !password) {
    //   return res.status(400).json({
    //     message: "Invalid Email or Password !!",
    //   });
    // }

    const user = await User.findOne({
      email,
    });

    if (user) {
      const isMatch = await bcrypt.compare(password, user.password);

      if (isMatch) {
        const token = createToken(user._id, email);

        res.cookie("token", token, cookiesOption);

        res.status(200).json({
          message: "Login Succesfully !!",
        });
      } else {
        res.status(401).json({
          message: "Invalid Password !!",
        });
      }
    } else {
      res.status(400).json({
        message: "Invalid email",
      });
    }
  } catch (err) {
    res.status(500).json({
      message: "Interanl Server Error !!",
    });
  }
};

export const logout = async (req, res) => {
  /*
  
    # LOGIN

    Cookie create karni hai
    → httpOnly / secure useful


    # LOGOUT

    Cookie delete karni hai
    → httpOnly / secure ki zarurat nahi

  */

  res.clearCookie("token", {
    httpOnly: true,
    secure: false,
  });

  res.status(200).json({
    message: "User loggedOut Successfully !!",
  });
};

// export const profile = async(req,res) => {
//   try {

//     const {email} = req.body

//     if(!email) {
//       res.status(400).json({
//         message : "Email is missing !!"
//       })
//     }

//     const existingUser = await User.findOne({
//       email
//     })

//     if(!existingUser) {
//       res.status(404).json({
//         message : "User not found !!"
//       })
//     }

//     res.status(200).json({
//       message : "User info !!",
//       name : existingUser.name,
//       age : existingUser.age,
//       email,
//       usage : existingUser.usage
//     })

//   }
//   catch(err) {
//     console.log(err)
//     res.status(500).json({
//       message : "Internal Server Error !!"
//     })
//   }
// }

export const profile = async (req, res) => {
  try {
    // profile ki infomation send karni padegi
    // Database ke ander call karni padegi , us user ko search  karne ke liye on the basic of _id or email etc..

    res.status(200).json({
      name: req.user.name,
      age: req.user.age,
      email: req.user.email,
      usage: req.user.usage,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { userID } = req.params;

    if (!userID) {
      return res.status(404).json({
        message: "Invalid User ID !!",
      });
    }

    // Step 1: user ki saari chats lo

    const userChats = await Chat.find({
      userId: userID,
    });

    // Step 2: unme se sirf IDs nikalo

    const chat = userChats.map((Chat) => {
      return Chat._id;
    });

    // const message = await Message.find({
    //   chatId : {
    //     $in : chat
    //   }
    // })

    // Step 3: un IDs wali chats ke saare messages lo

    await Message.deleteMany({
      chatId : {
        $in : chat
      }
    });

    await Chat.deleteMany({
      userId: userID,
    });

    const UserAccount = await User.deleteOne({
      _id: userID,
    });

    res.clearCookie("token" , {
      httpOnly : true,
      secure : false
    })

    res.status(200).json({
      message: "User Account Successfully Deleted !!",
      UserAccount,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Internal Server Error !!",
    });
  }
};
