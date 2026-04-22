const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  userName: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true,
    required: true
  },
  emailId: {
    type: String,
    unique: true,
    trim: true,
    lowercase: true,
    required: true,
  },
  password: {
    type: String,
    required: true,
    minLength: 6
  },
}, { timestamps: true });

const userModel = mongoose.model('User', userSchema);

module.exports = userModel;