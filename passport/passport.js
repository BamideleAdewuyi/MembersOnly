const passport = require("passport");
const LocalStrategy = require("passport-local").Strategy;
const db = require("../db/queries");

passport.use(
    new LocalStrategy(async (username, password, done) => {
        try {
            const { rows } = db.findUserByUsername(username);
            const user = rows[0];

            if (!user) {
                return done(null, false, { message: "Username not found" });
            }

            if (user.password != password) {
                return done(null, false, { message: "Incorrect password" });
            }

            return done(null, user);
        } catch(err) {
            return done(err);
        }
    })
);