import User from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { expressjwt } from "express-jwt";
import config from "./../../config/config.js";
const signin = async (req, res) => {
  try {
    let user = await User.findOne({ email: req.body.email });
    if (!user) return res.status(401).json({ error: "User not found" });
    if (!user.authenticate(req.body.password)) {
      return res.status(401).send({ error: "Email and password don't match." });
    }
    if (!user.role) user.role = "User";
    if (user.isModified("hashed_password") || user.isModified("role")) await user.save();
    const token = jwt.sign({ _id: user._id, role: user.role }, config.jwtSecret, { expiresIn: "1d" });
    res.cookie("t", token, { httpOnly: true, sameSite: "lax", maxAge: 86400000 });
    return res.json({
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    return res.status(401).json({ error: "Could not sign in" });
  }
};
const signout = (req, res) => {
  res.clearCookie("t");
  return res.status(200).json({
    message: "signed out",
  });
};
const requireSignin = expressjwt({
  secret: config.jwtSecret,
  algorithms: ["HS256"],
  userProperty: "auth",
});
const hasAuthorization = (req, res, next) => {
  const authorized = req.profile && req.auth && req.profile._id == req.auth._id;
  if (!authorized) {
    return res.status(403).json({
      error: "User is not authorized",
    });
  }
  next();
};
const requireAdmin = (req, res, next) => {
  if (!req.auth || req.auth.role !== "Admin") {
    return res.status(403).json({ error: "Administrator access is required" });
  }
  next();
};
export default { signin, signout, requireSignin, hasAuthorization, requireAdmin };
