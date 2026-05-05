const Portfolio = require("../models/Portfolio");

// GET Portfolio
exports.getPortfolio = async (req, res) => {
  try {
    const data = await Portfolio.findOne();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE / CREATE Portfolio
exports.updatePortfolio = async (req, res) => {
  try {
    let data = await Portfolio.findOne();

    if (data) {
      data = await Portfolio.findOneAndUpdate({}, req.body, { new: true });
    } else {
      data = new Portfolio(req.body);
      await data.save();
    }

    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};