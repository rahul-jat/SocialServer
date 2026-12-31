import mongoose from "mongoose";
import validator from "validator";
import jwt from "jsonwebtoken";
import process from "node:process";
import { hashPassword, comparePassword } from "../utils/hashing.mjs";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      minLength: 1,
      maxLength: 20,
    },
    lastName: {
      type: String,
      trim: true,
      lowercase: true,
      minLength: 1,
      maxLength: 20,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      validate(value) {
        if (!validator.isEmail(value)) {
          throw new Error("Not a valid email.!");
        }
      },
    },
    gender: {
      type: String,
      required: true,
      validate(value) {
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("not a valid gender value");
        }
      },
    },
    address: {
      type: String,
      minLength: 1,
      maxLength: 255,
    },
    age: {
      type: Number,
      min: 18,
      max: 100,
    },
    password: {
      type: String,
      validate(value) {
        if (!validator.isStrongPassword(value)) {
          throw new Error("Enter a strong password.!");
        }
      },
    },
    photoUrl: {
      type: String,
      default:
        "https://media.istockphoto.com/id/2212478701/vector/monochrome-female-silhouette-with-short-hair.jpg",
      validate(value) {
        if (!validator.isURL(value)) {
          throw new Error("Not a value image url");
        }
      },
    },
    skills: [String],
  },
  {
    timestamps: true,
  },
);

userSchema.methods.verifyPassword = function (password) {
  return comparePassword(password, this.password);
};

userSchema.methods.createSessionToken = async function () {
  const token = await jwt.sign(
    { _id: this._id, email: this.email },
    process.env.JWT_SECRET,
    { expiresIn: 60 },
  );
  return token;
};

const User = mongoose.model("User", userSchema);

export default User;
