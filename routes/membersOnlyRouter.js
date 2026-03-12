const { Router } = require("express");
const membersOnlyController = require("../controllers/membersOnlyController");
const membersOnlyRouter = Router();
const userPassport = require("../passport/userPassport").userPassport;

// Get
membersOnlyRouter.get("/", membersOnlyController.homeGet);
membersOnlyRouter.get("/signUp", membersOnlyController.signUpGet);
membersOnlyRouter.get("/memberSignUp", membersOnlyController.memberSignUpGet);
membersOnlyRouter.get("/logIn", membersOnlyController.logInGet);
membersOnlyRouter.get("/logOut", membersOnlyController.logOutGet);

// Post
membersOnlyRouter.post("/newUser", membersOnlyController.newUserPost);
membersOnlyRouter.post(
    "/logIn",
    userPassport.authenticate("local", {
        successRedirect: "/",
        failureRedirect: "/"
    })
);

module.exports = membersOnlyRouter;