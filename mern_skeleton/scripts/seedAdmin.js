import "dotenv/config";
import mongoose from "mongoose";
import config from "../config/config.js";
import User from "../server/models/user.model.js";

const { ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!config.mongoUri || !ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  throw new Error("Set MONGODB_URI, ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD before seeding the administrator.");
}
if (ADMIN_PASSWORD.length < 6) throw new Error("ADMIN_PASSWORD must be at least 6 characters long.");

try {
  await mongoose.connect(config.mongoUri);
  const existing = await User.findOne({ email: ADMIN_EMAIL });
  const admin = existing || new User({ email: ADMIN_EMAIL });
  admin.name = ADMIN_NAME;
  admin.email = ADMIN_EMAIL;
  admin.password = ADMIN_PASSWORD;
  admin.role = "Admin";
  await admin.save();
  console.log("Administrator account is ready.");
} finally {
  await mongoose.disconnect();
}
