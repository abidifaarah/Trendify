const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Please enter your name"],
    maxLength: [30, "Name cannot exceed 30 characters"],
  },
  email: {
    type: String,
    required: [true, "Please enter your email"],
    unique: true,
    validate: [validator.isEmail, "Please enter a valid email"],
  },
  password: {
    type: String,
    required: [true, "Please enter your password"], 
    minLength: [6, "Password must be at least 6  characters long"],
    select: false, // this will hide the password field from the output
  },
  role: {
    type: String,
    default: "user"
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  resetPasswordToken: String,
  resetPasswordExpire: Date,


})

// Hash the password before saving it to the database
userSchema.pre("save", async function(next) {
  //check if the password has already been stored
  if (!this.isModified("password")){
    next();
  }
  this.password = await bcrypt.hash(this.password, 10)
})

// compare the entered password with the hashed password
userSchema.methods.comparePassword = async function(enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
}

// return json token 
userSchema.methods.getJsonWebToken = function() {
  return jwt.sign({ id: this._id }, process.env.JWT_SECRET, { 
    expiresIn: process.env.JWT_EXPIRE 
  });
}

// generate password reset token
userSchema.methods.getResetPasswordToken = function() {
  // Generate token
  const resetToken = crypto.randomBytes(20).toString("hex");
  // Hash token
  this.resetPasswordToken = crypto
   .createHash("sha256")
   .update(resetToken)
   .digest("hex");

  // Set token expiration date
  this.resetPasswordExpire = Date.now() + 30 * 60 * 1000; // 30 minutes
  return resetToken;
}

module.exports = mongoose.model("User", userSchema);
