const User = require("../model/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Register User
const signUp = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // Validate user input
    if (!username || !email || !password) {
      return res.status(400).json({
        msg: "Please provide username, email, and password",
      });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        msg: "Email already exists. Please login",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a user
    const user = await User.create({
      username,
      email,
      password: hashedPassword,
    });

    res.status(201).json({
      msg: "User registered successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      msg: error.message,
    });
  }
};

// Login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        msg: "Please provide email and password",
      });
    }

    // Check if user already exists
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        msg: "User not found",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        msg: "Invalid Password",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        username: user.username,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "3d",
      },
    );

    res.status(200).json({
      msg: "Login Successful",
      token,
    });
  } catch (error) {
    res.status(500).jsosn({
      msg: error.message,
    });
  }
};
module.exports = {
  signUp,
  login,
};
