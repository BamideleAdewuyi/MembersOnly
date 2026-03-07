const { Router } = require("express");
const membersOnlyController = require("../controllers/membersOnlyController");
const membersOnlyRouter = Router();

// Get
membersOnlyRouter.get("/", membersOnlyController.homeGet);
membersOnlyRouter.get("/signUp", membersOnlyController.signUpGet);

// Post
membersOnlyRouter.post("/newUser", membersOnlyController.newUserPost);

module.exports = membersOnlyRouter;