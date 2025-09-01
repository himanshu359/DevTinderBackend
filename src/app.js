const express = require("express");
const { connectDb } = require("../config/database");
const { User } = require("./models/user");
const validate = require('validator')

const app = express();

app.use(express.json());

app.post("/signup", async (req, res, next) => {
  const user = new User(req.body);
  try {
    if(!validate.isEmail(user.emailId)){
        throw new Error("email is invalid")
    }
    await user.save();
    res.send("saved successfully");
  } catch (err) {
    res.status(400).send("error in saving the details" + err);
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

    if(req.body?.skills.length > 10){
        throw new Error("Skills must be under 10")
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
