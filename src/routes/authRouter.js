const express = require('express')
const bCrypt = require('bcrypt')
const User = require('../models/user');
const cookieParser = require('cookie-parser');
const authRouter = express.Router()
const validateSignUpData = require('../utils/validation')

const app = express();

app.use(express.json());
app.use(cookieParser())

authRouter.post("/signup", async (req, res) => {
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


authRouter.post("/login", async (req, res) => {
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

      const token = await user.getJwt()

      res.cookie("token", token, {expires:'7d'});
      res.send("login successfully");
    }
  } catch (err) {
    res.status(400).send("Invalid details" + err.message);
  }
});


authRouter.post('/logout', (req,res)=>{
    
})

module.exports = authRouter;