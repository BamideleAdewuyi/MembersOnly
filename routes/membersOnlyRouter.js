const { Router } = require("express");
const membersOnlyController = require("../controllers/membersOnlyController");
const membersOnlyRouter = Router();

// Get
membersOnlyRouter.get("/", membersOnlyController.homeGet);

// Post
membersOnlyRouter.post("/newUser", membersOnlyController.newUserPost);

module.exports = membersOnlyRouter;