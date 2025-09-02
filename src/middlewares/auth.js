const jwt = require("jsonwebtoken");
const User = require("../models/user");

const userAuth = async (req, res, next) => {
  try {
    const cookies = req.cookies;
    const { token } = cookies;
    if(!token){
        throw new Error ("invalid token")
    }
    const decodeToken = await jwt.verify(
      token,
      "ksnciudcniudscnuids"   );

    const { _id } = decodeToken;

    const user = await User.findById({ _id });

    if (!user) {
      throw new Error("User not found");
    }
    req.user = user;
    next();
  } catch (err) {
    res.status(400).send("Invalid credientials")
  }
};

module.exports = { userAuth };
