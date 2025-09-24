const { body, validationResult } = require("express-validator");
const db = require("../models/queries");

exports.getIndex = async (req, res) => {
  const uniqueItems = await db.getEachProductType();
  res.render("index", {
    title: "Apparel Shop",
    data: uniqueItems,
  });
};

exports.getProductByTitle = async (req, res) => {
  const slug = req.params.slug;
  const data = await db.getAllProducts();
  const product = data.find((item) => item.slug === slug);

  if (product) {
    res.render("product", { title: product.name, product: product });
  } else {
    res.status(404).send("Product not found");
  }
};

exports.getShoes = async (req, res) => {
  const data = await db.getAllShoes();
  if (data) {
    res.render("shoes", { title: "All Shoes", data: data });
  } else {
    res.status(404).send("Product not found");
  }
};

exports.getAdmin = async (req, res) => {
  const data = await db.getAllProducts();
  if (data) {
    res.render("admin/admin", { title: "Admin Page", data: data });
  } else {
    res.status(404).send("Product not found");
  }
};

exports.getProductToUpdate = async (req, res) => {
  const slug = req.params.slug;
  const data = await db.getAllProducts();
  const product = data.find((item) => item.slug === slug);
  const categories = await db.getAllCatgories();

  if (product) {
    res.render("admin/update-item", {
      title: product.name,
      product: product,
      categories: categories,
    });
  } else {
    res.status(404).send("Product not found");
  }
};

const validateInputs = [
  body("name").notEmpty().withMessage("Name is required"),
  body("price")
    .notEmpty()
    .withMessage("Price is required")
    .isFloat({ gt: 0 })
    .withMessage("Price must be a positive number"),
  body("description").notEmpty().withMessage("Description is required"),
  body("category").notEmpty().withMessage("Category is required"),
  body("images").notEmpty().withMessage("At least one image URL is required"),
  body("adminPassword").custom((value, { req }) => {
    if (value !== process.env.ADMIN_PASSWORD) {
      throw new Error("Incorrect admin password");
    }
    return true;
  }),
];

exports.postEditProduct = [
  validateInputs,
  async (req, res) => {
    const errors = validationResult(req);
    const slug = req.params.slug;

    if (!errors.isEmpty()) {
      const data = await db.getAllProducts();
      const product = data.find((item) => item.slug === slug);
      const categories = await db.getAllCatgories();

      return res.status(400).render("admin/update-item", {
        title: product.name,
        product: product,
        categories: categories,
        errors: errors.array(),
      });
    }

    console.log(req.body);
    const { name, price, description, category, images } = req.body;
    const updatedFields = {
      name,
      price: parseFloat(price),
      description,
      category,
      images: images.split(",").map((img) => img.trim()),
    };
    try {
      await db.updateProduct(slug, updatedFields);
      res.redirect("/admin");
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).send("Internal Server Error");
    }
  },
];

exports.postDeleteProduct = [
  body("adminPassword").custom((value, { req }) => {
    console.log("Received password:", value); // Debug what's received
    console.log("Expected password:", process.env.ADMIN_PASSWORD); // Debug what's expected
    console.log("Match:", value === process.env.ADMIN_PASSWORD); // Debug if they match

    if (value !== process.env.ADMIN_PASSWORD) {
      throw new Error("Incorrect admin password");
    }
    return true;
  }),
  async (req, res) => {
    const errors = validationResult(req);
    const slug = req.params.slug;

    if (!errors.isEmpty()) {
      const data = await db.getAllProducts();

      return res.status(400).render("admin/admin", {
        title: "Admin Page",
        data: data,
        errors: errors.array(),
      });
    }

    try {
      await db.deleteProduct(slug);
      res.redirect("/admin");
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).send("Internal Server Error");
    }
  },
];
