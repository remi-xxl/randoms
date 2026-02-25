import passport from "passport";
import { Strategy } from "passport-local";
import { mockUser } from "../utils/constant.mjs";
import { User } from "../mongoose/schemas/user.mjs";
import { comparePassword } from "../utils/helpers.mjs";

//store session user
passport.serializeUser((user, done) => {
    console.log(`Inside Serialize User`)
    console.log(user)
    done(null, user.id);
})

//turn that stored session info back into a real user
passport.deserializeUser(async (id, done) => {
    console.log(`Inside Deserializer`);
    console.log(`Deserializing user ID :${id}`)
    try {
        const findUser = await User.findById(id)
        if (!findUser)  throw new Error('User not Found')
        done(null, findUser)
    } catch (error) {
        done(error, null)
    }
})
export default passport.use(
    new Strategy(async (username, password, done) => {
        try {
            const findUser = await User.findOne({ username });
            if (!findUser) throw new Error('user not found')

            const isMatch = await comparePassword(password, findUser.password);
            if (!isMatch) {
                return done(null, false)
            }
            done(null, findUser)
        } catch (error) {
            done(error, null);
        }
    })
);











//if youre not using username ....if something else then i use {usernameField: "email"} as the option make i no forget