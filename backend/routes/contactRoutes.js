// const express = require("express");
// const router = express();
// const contactModel = require("../models/contactModel");

// // CRUD=> Create(post); Read(get); Update(put/patch); Delete(delete)
// // post => Create / add => .save(); marr info nga input => req.body
// router.post("/addContact/", async (req, res) => {
//   try {
//     // Marr info nga react(input) dhe kalohen tek modeli
//     console.log(req.body);
//     const newContact = new contactModel(req.body);
//     // Informacionet e modelit => ruhen
//     await newContact.save();
//     console.log("Contact created");
//     res.status(200).send(newContact);
//   } catch (err) {
//     console.log("Not add " + err);
//     res.status(500).send("Not add " + err);
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Contact = require("../models/contactModel");

router.post("/addContact", async (req, res) => {
  try {
    const { firstname, lastname, email, message } = req.body;

    // basic validation (course-friendly)
    if (!firstname || !lastname || !email || !message) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newContact = await Contact.create({
      firstname,
      lastname,
      email,
      message,
    });

    res.status(201).json(newContact);
  } catch (err) {
    console.log("Not add", err);
    res.status(500).json({ message: "Not add", error: String(err) });
  }
});

module.exports = router;

