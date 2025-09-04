const express = require('express');
const profileRouter = express.Router();
const {userAuth} = require('../middlewares/auth');
const cookieParser = require('cookie-parser');
const app = express();

app.use(express.json())
app.use(cookieParser)

profileRouter.get("/profile", userAuth, async (req, res) => {
  try {
    const user = req.user;
    res.send("user");
  } catch (err) {
    res.status(400).send("please login again");
  }
});

module.export = profileRouter