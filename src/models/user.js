const mongoose = require("mongoose");
const validate = require("validator");
const jwt = require("jwt");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      maxLength: 25,
      minLength: 2,
    },
    lastName: {
      type: String,
      maxLength: 25,
      minLength: 2,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      validate(value) {
        if (!validate.isEmail(value)) {
          throw new Error("Invalid email address");
        }
      },
    },
    gender: {
      type: String,
      validate(value) {
        if (!["male", "female", "others"].includes(value)) {
          throw new Error("Not valid");
        }
      },
    },
    password: {
      type: String,
      required: true,
      maxLength: 25,
      minLength: 8,
    },
    age: {
      type: Number,
      required: true,
      minLength: 18,
    },
    photoUrl: {
      type: String,
      validate(value) {
        if (!validate.isURL(value)) {
          throw new Error("Invalid URL");
        }
      },
    },
    about: {
      type: String,
    },
    skills: {
      type: [String],
    },
  },
  {
    timeStamp: true,
  }
);

userSchema.methods.getJwt = async function () {
    const user = this
  const token = await jwt.sign({ _id: userSchema.id }, "jvuvuvyuy", {
    expiresIn: "7d",
  });
  return token;
};

const User = mongoose.model("User", userSchema);

module.exports = {
  User,
};
