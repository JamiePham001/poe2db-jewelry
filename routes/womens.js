const { Router } = require("express");
const womensRouter = Router();
const womens = require("../controllers/womens");

womensRouter.get("/", womens.getWomensWear);

module.exports = womensRouter;
