import mongoose from "mongoose";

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
      lowercase: true,
      trim: true,
      minLength: 1,
      maxLength: 255,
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
    },
  },
  {
    timestamps: true,
  },
);

const User = mongoose.model("User", userSchema);

export default User;
