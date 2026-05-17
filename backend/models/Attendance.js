const mongoose = require("mongoose");

const AttendanceSchema = new mongoose.Schema({
  user_id: String,
  name: String,
  marked_date: {
    type: String,
    default: () => new Date().toISOString().split("T")[0],
  },
  created_at: {
    type: Date,
    default: Date.now,
  },
}, {
  collection: "attendance"
});

module.exports = mongoose.model("Attendance", AttendanceSchema);