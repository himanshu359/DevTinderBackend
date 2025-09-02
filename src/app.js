const express = require("express");
const { connectDb } = require("../config/database");
const { User } = require("./models/user");
const validateSignUpData = require("./utils/validation");
const bCrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const { userAuth } = require("./middlewares/auth");

const app = express();

app.use(express.json());
app.use(cookieParser());

app.post("/signup", async (req, res, next) => {
  try {
    validateSignUpData();
    const { firstName, lastName, emailId, password } = req.body;
    const hashPassword = bCrypt.hash(password, 10);
    const user = new User({
      firstName,
      lastName,
      emailId,
      password: hashPassword,
    });
    await user.save();
    res.send("saved successfully");
  } catch (err) {
    res.status(400).send("error in saving the details" + err);
  }
});

//LOGIN

app.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send("user");
  } catch (err) {
    res.status(400).send("please login again");
  }
});

app.post("/login", async (req, res) => {
  try {
    const { emailId, password } = req.body;
    if (!validator.isEmail(emailId)) {
      throw new Error("Invalid email");
    }
    const user = await User.find({ emailId: emailId });
    if (!user) {
      throw new Error("email does not exists");
    }
    const isPasswordValid = bCrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new Error("Wrong password entered");
    } else {
      //creating JWT token

      const token = await jwt.sign({ _id: user._id }, "ksnciudcniudscnuids");

      res.cookie("token", token);
      res.send("login successfully");
    }
  } catch (err) {
    res.status(400).send("Invalid details" + err.message);
  }
});

//GET all the users from database

app.get("/feed", async (req, res) => {
  try {
    const feed = await User.find({});
    res.send(feed);
  } catch (err) {
    res.status(400).send("something went wrong");
  }
});

//DELETE
app.delete("/delete", async (req, res) => {
  const userId = req.body.userId;
  try {
    const deletedUser = await User.findByIdAndDelete({ _id: userId });
    res.send("user deleted successfully");
  } catch (err) {}
});

//PATCH
app.patch("/patch", async (req, res) => {
  const userId = req.body.userId;
  try {
    const AllowedUpdateField = ["gender", "age", "photoUrl", "about", "skills"];
    const isUpdatingFieldValid = Object.keys(req.body).every((k) =>
      AllowedUpdateField.includes(k)
    );

    if (!isUpdatingFieldValid) {
      throw new Error("Invalid field");
    }

    if (req.body?.skills.length > 10) {
      throw new Error("Skills must be under 10");
    }
    await User.findByIdAndUpdate({ _id: userId }, req.body, {
      runValidators: true,
    });
  } catch (err) {
    res.status(400).send("something went wrong");
  }
});

connectDb()
  .then(() => {
    console.log("Connect Successfull");
    app.listen(3000, () => {
      console.log("listening to port 3000");
    });
  })
  .catch((err) => {
    console.log(err);
  });
