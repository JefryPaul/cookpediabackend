const jwt = require('jsonwebtoken');
const users = require("../models/userModel");
const bcrypt = require('bcrypt');

exports.registerController = async (req, res) => {
       console.log("Inside registerUserController");
    
    const { username, email, password } = req.body;

    try {
        const existingUser = await users.findOne({ email });
        if (existingUser) {
            res.status(400).json("User already exists");
        }else {
            const encryptedPassword = await bcrypt.hash(password, 10);
            const newUser = new users({ username, email, password : encryptedPassword,profile:"" });
            await newUser.save();
            res.status(200).json(newUser);
        }
    } catch (error) {
        res.status(500).json(error);
    }

}

exports.loginController = async (req, res) => {
  console.log('inside login controller');
  console.log(req.body);

  const { email, password } = req.body;

  try {
    const existingUser = await users.findOne({ email });

    if (!existingUser) {
      return res.status(401).json("Invalid credentials");
    }

    let isUserLoggedin;

    if (existingUser.role === "user") {
      isUserLoggedin = await bcrypt.compare(password, existingUser.password);
    } else {
      isUserLoggedin = password === existingUser.password;
    }

    if (!isUserLoggedin) {
      return res.status(401).json("Invalid credentials");
    }

    const token = jwt.sign(
      { email: existingUser.email, role: existingUser.role },
      process.env.JWTSECRET, 
      { expiresIn: "1d" }
    );

    res.status(200).json({
      user: existingUser,
      token
    });

  } catch (error) {
    console.error(error);
    res.status(500).json("Server error");
  }
};
