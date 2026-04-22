const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multer");
const Card = require("../models/cardModel");

router.post("/create-card", upload.single("image"), async (req, res) => {
  try {
    const { title } = req.body;

    const newCard = new Card({
      title,
      image: req.file.filename,
    });

    await newCard.save();

    res.json({
      message: "Card created",
      data: newCard,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get("/cards", async (req, res) => {
  const cards = await Card.find();
  res.json(cards);
});
router.put("/update-card/:id", async (req, res) => {
  try {
    const { title } = req.body;

    const updatedCard = await Card.findByIdAndUpdate(
      req.params.id,
      { title },
      { new: true }
    );

    res.json(updatedCard);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
const fs = require("fs");
const path = require("path");

router.delete("/delete-card/:id", async (req, res) => {
  try {
    const card = await Card.findById(req.params.id);

    // delete image from uploads folder
    const imagePath = path.join(__dirname, "uploads", card.image);
    if (fs.existsSync(imagePath)) {
      fs.unlinkSync(imagePath);
    }

    await Card.findByIdAndDelete(req.params.id);

    res.json({ message: "Card deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
module.exports = router;
