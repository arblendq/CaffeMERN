


const express = require("express");
const router = express.Router();
const itemModel = require("../models/itemModel");
const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "..", "images"));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});


const fileFilter = (req, file, cb) => {
  const allowedFileTypes = ["image/jpeg", "image/jpg", "image/png"];
  if (allowedFileTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(null, false);
  }
};

let upload = multer({ storage, fileFilter });

// CREATE
router.post("/addItem", upload.single("photo"), async (req, res) => {
  try {
    const userId = req.body.userId;
    if (!req.file) return res.status(400).send("Photo is required");  //edittt

    const newItem = new itemModel({
      ...req.body,
      photo: req.file ? req.file.filename : null,
      userItem: userId,
    });
    await newItem.save();
    res.status(200).send(newItem);
  } catch (err) {
    res.status(500).send("Not add " + err);
  }
});

// READ ALL
router.get("/readAllItem", async (req, res) => {
  try {
    const allItem = await itemModel.find({});
    res.status(200).send(allItem);
  } catch (err) {
    res.status(500).send("Not read all item " + err);
  }
});

// READ ONE
router.get("/readOneItem/:id", async (req, res) => {
  try {
    const oneItem = await itemModel.findById(req.params.id);
    res.status(200).send(oneItem);
  } catch (err) {
    res.status(500).send("Not read one item " + err);
  }
});

// DELETE
router.delete("/deleteOneItem/:id", async (req, res) => {
  try {
    await itemModel.findByIdAndDelete(req.params.id);
    res.status(200).send("Deleted");
  } catch (err) {
    res.status(500).send("Not deleted item " + err);
  }
});

// UPDATE
router.put("/updateOneItem/:id", upload.single("photo"), async (req, res) => {
  try {
    const infoItem = { ...req.body };
    if (req.file) infoItem.photo = req.file.filename;

    const updateItem = await itemModel.findByIdAndUpdate(
      req.params.id,
      { $set: infoItem },
      { new: true }
    );

    res.status(200).send(updateItem);
  } catch (err) {
    res.status(500).send("Not updated item " + err);
  }
});

module.exports = router;
