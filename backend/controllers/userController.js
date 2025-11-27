import User from "../models/userModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


//generate token
export const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: "7d",
    });
}

// Create a new user

export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body; 

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: "User already exists" });
        }
        if (password.length < 8 ){
            return res.status(400).json({ message: "Password must be at least 8 characters long" });
        }

        //hash password before saving (omitted for brevity)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Create new user
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
        });
        res.status(201).json({
            _id: user._id,
            name: user.name,  
            email: user.email,
            token: generateToken(user._id),
        });  
    } catch (error) {
        res.status(500).json({ 
            message: "Server Error",
            error: error.message 
        });
    }
}

// User login
export const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;   
        // Check if user exists
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }
        res.status(200).json({
            _id: user._id,
            name: user.name,
            email: user.email,
            token: generateToken(user._id),
        });
    } catch (error) {
        res.status(500).json({ 
            message: "Server Error",
            error: error.message 
        });
    }
}

// Get user profile

export const getUserProfile = async (req, res) => {
    try {
        // Ensure we use the imported User model (capitalized) and the correct id
        const foundUser = await User.findById(req.user?._id || req.user?.id).select("-password");
        if (foundUser) {
            res.status(200).json(foundUser);
        } else {
            res.status(404).json({ message: "User not found" });
        }
    }
    catch (error){
       res.status(500).json({ 
            message: "Server Error",
            error: error.message 
        });
    }
}