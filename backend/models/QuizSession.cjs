const mongoose = require("mongoose");
const schema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, required: true },
  noteId: { type: mongoose.Schema.Types.ObjectId, required: true },
  questions: [{ options: [String], answer: String }],
  expiresAt: { type: Date, required: true, expires: 0 },
});
module.exports = mongoose.model("QuizSession", schema);
