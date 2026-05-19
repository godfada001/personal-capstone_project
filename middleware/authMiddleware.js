import jwt from "jsonwebtoken";
import User from "../model/userModel.js";

// AUTHENTICATION
export const protect = async (req, res, next) => {
  try {
    let token;

    // GET TOKEN FROM HEADER
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }

    // CHECK TOKEN
    if (!token) {
      return res.status(401).json({
        message: "Not authorized, no token",
      });
    }

    // VERIFY TOKEN
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // FIND USER
    req.user = await User.findById(decoded.id).select("-password");

    // CHECK USER
    if (!req.user) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Not authorized",
    });
  }
};

// ROLE AUTHORIZATION
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        message: "Access denied",
      });
    }

    next();
  };
};