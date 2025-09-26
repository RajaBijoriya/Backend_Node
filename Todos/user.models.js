import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  // normal approuch
  // {
  //     username: String,
  //     email: String,
  //     isActive: Boolean
  // }

  // industries approuch
  {
    username: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    password: {
      type: String,
      required: [true, "password is require"],
    },
  },
  { timeseries: true }
);

export const User = mongoose.model("User", userSchema);
