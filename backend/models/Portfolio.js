const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema({
  name: String,
  role: String,
  about: String,
  skills: [String],
  projects: [
    {
      title: String,
      description: String,
      image: String,
      link: String,
    },
  ],
  social: {
    github: String,
    linkedin: String,
    email: String,
  },
});

module.exports = mongoose.model("Portfolio", portfolioSchema);