const bcrypt = require("bcrypt");
const userModel = require("../models/userModel");
const generateToken = require("../middlewares/generateToken");

const signUp = async (req, res) => {
  try {
    const { userName, emailId, password } = req.body;
    const existingUser = await userModel.findOne({ emailId });
    if (existingUser) {
      const isMatch=await bcrypt.compare(password,existingUser.password);
      if(isMatch){
        return res.status(400).json({
          message:"User Already exists"
        })
      }
      return res.status(401).json({
        message:"Unauthorized"
      })
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = await userModel.create({
      userName,
      emailId,
      password: hashedPassword,
    });

    const token = generateToken(newUser);
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });
    // send response
    res.status(201).json({
      message: "User registered successfully",
      user: newUser,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "server error",
    });
  }
};

const logIn = async (req, res) => {
  try {
    const { emailId, password } = req.body;

    // check if user exists
    const existingUser = await userModel.findOne({ emailId });

    if (!existingUser) {
      return res.status(400).json({
        message: "User not found",
      });
    }

    // compare password
    const isMatch = await bcrypt.compare(password, existingUser.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid credentials",
      });
    }

    // generate token
    const token = generateToken(existingUser);

    // send cookie
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    // send response
    res.status(200).json({
      message: "Login successful",
      user: {
        _id: existingUser._id,
        userName: existingUser.userName,
        emailId: existingUser.emailId,
      },
    });
  } catch (error) {
    console.error(error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};

module.exports = { signUp, logIn };
