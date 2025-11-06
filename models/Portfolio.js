const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  name: String,
  title: String,
  about: String,
  image: String,
  skills: [String],
  education: [
    {
      course: String,
      institution: String,
      year: String,
    },
  ],
  contact: {
    email: String,
    phone: String,
    address: String,
  },
  socialLinks: {
    linkedin: String,
    github: String,
  },
});

module.exports = mongoose.model('Portfolio', portfolioSchema);
