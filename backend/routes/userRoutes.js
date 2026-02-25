

const express = require("express");
const router = express();
const userModel = require("../models/userModel");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

router.use(express.json());
router.use(cookieParser());

// Register
router.post("/register", async (req, res) => {
  try {
    const userInfo = req.body;
    const findUser = await userModel.findOne({ email: userInfo.email });
    if (findUser) {
      return res.status(400).send("User exists");
    }
    const newUser = new userModel({
      ...userInfo,
      password: bcrypt.hashSync(userInfo.password, 10),
    });
    await newUser.save();
    res.status(200).send(newUser);
  } catch (err) {
    res.status(500).send("User not created: " + err);
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const userInfo = req.body;
    const findUser = await userModel.findOne({ email: userInfo.email });
    if (!findUser) return res.status(404).send("User not found");

    const passwordCompare = bcrypt.compareSync(userInfo.password, findUser.password);
    if (!passwordCompare) return res.status(400).send("Wrong credentials");

    const token = jwt.sign(
      {
        id: findUser._id,
        username: findUser.username,
        email: findUser.email,
        role: findUser.role, // ✅ Correct reference
      },
      "secret",
      { expiresIn: "1h" }
    );

    res
      .cookie("accessToken", token, { httpOnly: true, maxAge: 360000 })
      .json({
        id: findUser._id,
        username: findUser.username,
        email: findUser.email,
        role: findUser.role, // ✅ send role to frontend
      });
  } catch (err) {
    res.status(500).send("Login failed");
  }
});

// Get current user
router.get("/user", async (req, res) => {
  const { accessToken } = req.cookies;
  if (!accessToken) return res.status(401).send("Unauthorized");

  jwt.verify(accessToken, "secret", {}, (err, info) => {
    if (err) {
      console.log("Unauthorized");
      return res.status(401).send("Unauthorized");
    }
    res.status(200).send(info);
  });
});

// Logout
router.post("/logout", async (req, res) => {
  res
    .cookie("accessToken", "", { expires: new Date(0), httpOnly: true })
    .json("Logged out");
});

module.exports = router;
