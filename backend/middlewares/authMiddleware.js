import user from "../models/userModel.js";
import jwt from "jsonwebtoken";

//auth middleware
export const protect = async (req, res, next) => {
    try {
        let token  = req.headers.authorization;
        if (token && token.startsWith("Bearer")) {
            token = token.split(" ")[1];
            //verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            //get user from the token
            req.user = await user.findById(decoded.id).select("-password");
            next();
        } else {
            res.status(401).json({ message: "Not authorized, no token" });
        }
    } catch (error) {
        res.status(401).json({
             message: "Not authorized, token failed",
                error: error.message
            });
    }
}