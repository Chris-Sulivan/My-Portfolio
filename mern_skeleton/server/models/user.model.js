import mongoose from "mongoose";
import crypto from "crypto";
const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    required: "Name is required",
  },
  email: {
    type: String,
    trim: true,
    unique: "Email already exists",
    match: [/.+\@.+\..+/, "Please fill a valid email address"],
    required: "Email is required",
  },
  role: {
    type: String,
    enum: ["User", "Admin"],
    default: "User",
  },
  created: {
    type: Date,
    default: Date.now,
  },
  updated: {
    type: Date,
    default: Date.now,
  },
  hashed_password: {
    type: String,
    required: "Password is required",
  },
  salt: String,
});
UserSchema.virtual("password")
  .set(function (password) {
    this._password = password;
    this.salt = this.makeSalt();
    this.hashed_password = this.encryptPassword(password);
  })
  .get(function () {
    return this._password;
  });
UserSchema.path("hashed_password").validate(function (v) {
  if (this._password && this._password.length < 6) {
    this.invalidate("password", "Password must be at least 6 characters.");
  }
  if (this.isNew && !this._password) {
    this.invalidate("password", "Password is required");
  }
}, null);

UserSchema.methods = {
  authenticate: function (plainText) {
    const matches = this.encryptPassword(plainText) === this.hashed_password;
    if (matches && !this.salt.startsWith("scrypt$")) {
      this.salt = this.makeSalt();
      this.hashed_password = this.encryptPassword(plainText);
    }
    return matches;
  },
  encryptPassword: function (password) {
    if (!password) return "";
    try {
      if (this.salt.startsWith("scrypt$")) {
        return crypto.scryptSync(password, this.salt.slice(7), 64).toString("hex");
      }
      return crypto.createHmac("sha1", this.salt).update(password).digest("hex");
    } catch (err) {
      return "";
    }
  },
  makeSalt: function () {
    return `scrypt$${crypto.randomBytes(16).toString("hex")}`;
  },
};

export default mongoose.model("User", UserSchema);

