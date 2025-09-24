const { Router } = require("express");
const indexRouter = Router();
const index = require("../controllers/index");

indexRouter.get("/", index.getIndex);

indexRouter.get("/product/:slug", index.getProductByTitle);

indexRouter.get("/shoes", index.getShoes);

indexRouter.get("/admin", index.getAdmin);

indexRouter.get("/admin/edit/:slug", index.getProductToUpdate);
indexRouter.post("/admin/edit/:slug", index.postEditProduct);

indexRouter.post("/admin/delete/:slug", index.postDeleteProduct);

module.exports = indexRouter;
