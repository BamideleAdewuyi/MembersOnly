const { Router } = require("express");
const membersOnlyController = require("../controllers/membersOnlyController");
const membersOnlyRouter = Router();

// Get
membersOnlyRouter.get("/", membersOnlyController.homeGet);

module.exports = membersOnlyRouter;