import mongoose from "mongoose";

const ContactSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true, required: "Name is required" },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/.+@.+\..+/, "Please provide a valid email address"],
      required: "Email is required",
    },
    phone: { type: String, trim: true, default: "" },
    subject: { type: String, trim: true, required: "Subject is required" },
    message: { type: String, trim: true, required: "Message is required" },
    status: { type: String, enum: ["new", "read"], default: "new" },
  },
  { timestamps: true },
);

export default mongoose.model("Contact", ContactSchema);
