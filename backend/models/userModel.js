const mongoose = require('mongoose')
const userS= new mongoose.Schema({
username: {type: String},
email: {type: String},
password: {type: String},
role: { type: String, enum: ["user", "admin"], default:"user" }
})
const User = mongoose.model("User", userS)
module.exports = User