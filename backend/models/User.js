const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: String,
  descriptor: [Number],
}, {
  collection: "users"   // 🔥 FORCE correct collection
});

module.exports = mongoose.model("User", UserSchema);