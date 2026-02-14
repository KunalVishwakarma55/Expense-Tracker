import genToken from "../config/token.js";
import User from "../models/user.models.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
export const signup = async (req, res) => {
  try {
    const { username, password, email, fullname } = req.body;
    const findByUser = await User.findOne({ username });
    if (findByUser) {
      return res.status(400).json({ message: "Username already taken" });
    }

    const findByEmail = await User.findOne({ email });
    if (findByEmail) {
      return res.status(400).json({ message: "Email already registered" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      username,
      password: hashedPassword,
      email,
      fullname,
    });

    const token = await genToken(user._id);

     res.cookie("token", token, {
            httpOnly: true,
            sameSite: "strict", // fixed typo
            maxAge: 10*365*24*60*60*1000,
            secure: false, // only HTTPS in prod
        });


    res.status(201).json( user );
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const signin = async (req, res) => {
  try {
    const {username, password } = req.body;
    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid username or password" });
    }

    const token = await genToken(user._id);

     res.cookie("token", token, {
            httpOnly: true,
            sameSite: "strict", // fixed typo
            maxAge: 10*365*24*60*60*1000,
            secure: false, // only HTTPS in prod
        });


    res.status(200).json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export const signout = async (req, res) => {
  try {
   
    res.clearCookie("token", {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    res.status(200).json({ message: "Signout successful" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


export const getCurrentUser = async (req, res) => {
  try {
    const userId = req.userId; // set earlier by isAuth middleware

    if (!userId) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    const user = await User.findById(userId).select("-password"); 
    // exclude password field for security

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    return res.status(200).json(user);
  } catch (error) {
    console.error("Error fetching current user:", error);
    return res.status(500).json({ message: "Server error" });
  }
};