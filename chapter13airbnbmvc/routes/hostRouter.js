// External Module
const express = require("express");
const hostRouter = express.Router();

// Local Module
const hostController = require("../controllers/hostController");

hostRouter.get("/add-home", hostController.getaddhome);
hostRouter.post("/add-home", hostController.postaddhome);
hostRouter.get("/host-home-list", hostController.gethosthomes);

module.exports = hostRouter;