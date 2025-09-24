const db = require("../models/queries");

exports.getMensWear = async (req, res) => {
  const data = await db.getMensWear();
  if (data) {
    res.render("mens/mens", { title: "Mens Wear", data: data });
  } else {
    res.status(404).send("Product not found");
  }
};
