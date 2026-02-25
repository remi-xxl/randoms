import dotenv from "dotenv";
dotenv.config();
import passport from "passport";
import {GoogleUser} from '../mongoose/schemas/google-user.mjs'
import {Strategy as GoogleStrategy} from 'passport-google-oauth20'

passport.serializeUser((user, done) => {
    console.log(`Inside Serialize User`)
    console.log(user)
    done(null, user.id);
})

passport.deserializeUser(async (id,done) => {
    try {
        const findUser = await GoogleUser.findById(id);
        return findUser ? don(null, findUser): done(null,null);
    } catch (error) {
        return done(err)
    }
})
export default passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID ,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
            callBackURL:"http://localhost:3333/api/auth/google/redirect",
            
            scope: ['email', "profile"]
        }, async (accessToken, refreshToken, profile, done) => {
            let findUser;
            try{
               findUser = await  GoogleUser.findOne({
             google_id: profile.id
           });
            } catch(err) {
             return done(err,null)
            }

            try {
               if(!findUser) {
              const newUser = await GoogleUser.create({
                  email: profile.email,
                  google_id: profile.id,
                  full_name: profile.full_name,
                  last_login: new Date()
              });
              const newSavedUser = await newUser.save()
             done(null, newSavedUser)
             return done(null,newSavedUser)
           }  
        //      if(findUser) {
        //     user.last_login = new Date();
        //     await user.save();
        //     return done(null,user)
        //    }
           return done(null,findUser)

            } catch (error) {
                console.log(err)
             return done(err,null)    
            }
          
        }
    )
) 