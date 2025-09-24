const { Router } = require("express");
const mensRouter = Router();
const mens = require("../controllers/mens");

mensRouter.get("/", mens.getMensWear);

module.exports = mensRouter;
