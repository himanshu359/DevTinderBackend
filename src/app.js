const express = require("express");
const { connectDb } = require("../config/database");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser);

const authRouter = require('./routes/authRouter')
const profileRouter = require('./routes/profileRouter')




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
