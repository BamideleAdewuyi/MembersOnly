const { Router } = require("express");
const membersOnlyController = require("../controllers/membersOnlyController");
const membersOnlyRouter = Router();
const passport = require("../passport/passport").passport;

// Get
membersOnlyRouter.get("/", membersOnlyController.homeGet);
membersOnlyRouter.get("/signUp", membersOnlyController.signUpGet);
membersOnlyRouter.get("/memberSignUp", membersOnlyController.memberSignUpGet);
membersOnlyRouter.get("/adminSignUp", membersOnlyController.adminSignUpGet);
membersOnlyRouter.get("/logIn", membersOnlyController.logInGet);
membersOnlyRouter.get("/logOut", membersOnlyController.logOutGet);
membersOnlyRouter.get("/newMessage", membersOnlyController.newMessageGet);

// Post
membersOnlyRouter.post("/newUser", membersOnlyController.newUserPost);
membersOnlyRouter.post(
    "/logIn",
    passport.authenticate("user-local", {
        successRedirect: "/",
        failureRedirect: "/"
    })
);
membersOnlyRouter.post("/memberSignUp", membersOnlyController.newMemberPost);
membersOnlyRouter.post("/adminSignUp", membersOnlyController.newAdminPost);
membersOnlyRouter.post("/newMessage", membersOnlyController.newMessagePost);
membersOnlyRouter.post("/deleteMessage/:id", membersOnlyController.deleteMessagePost);

module.exports = membersOnlyRouter;