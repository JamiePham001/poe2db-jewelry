const db = require("../models/queries");

exports.getWomensWear = async (req, res) => {
  const data = await db.getWomensWear();
  if (data) {
    res.render("womens/womens", { title: "Womens Wear", data: data });
  } else {
    res.status(404).send("Product not found");
  }
};
