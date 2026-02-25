import dotenv from "dotenv";
dotenv.config();
console.log("ENV CHECK:", process.env.GOOGLE_CLIENT_ID);
import express from "express";
import route from './routes/index.mjs'
import cookieParser from "cookie-parser";
import session from "express-session";
import { mockUser } from "./utils/constant.mjs";
import passport from "passport";
import MongoStore from "connect-mongo";
// import "./strategies/local-strategy.mjs";
import mongoose from 'mongoose'
import "./strategies/google-strategy.mjs"

const app = express();




mongoose.connect(process.env.MONGO_URI)
.then(() => {

    console.log("connected to database")
})
.catch((err) => {
console.log(`Error  ${err}`)
})

app.use(express.json());
app.use(cookieParser("helloworld"));
app.use(session(
    {secret: 'dev',
        saveUninitialized: false,
        resave: false,
        cookie: {
            maxAge: 60000 * 60,
        },
        store:MongoStore.create({
            client: mongoose.connection.getClient(),
        })


    }
)); 
app.use(passport.initialize()) 
app.use(passport.session())
app.use(route)




const PORT = process.env.PORT || 3333;


app.get("/", (req, res) => {
    console.log(req.session.id) 
   console.log(req.session);

   req.session.visited = true;
  res.cookie('hello','world',{ maxAge: 60000});
  
  res.status(200).send({ msg: "hello", signed: true });
});


app.get("/api/auth/google",passport.authenticate("google",{scope: ["profile", "email"]}), (req,res) => {
    res.send("logged in successfully")
});
app.get("/api/auth/google/redirect", passport.authenticate("google"), (req,res) => {
    console.log(req.session);
    console.log(req.user)
    res.sendStatus(200);
} )

app.listen(PORT, () => {
  console.log(`running on port ${PORT}`);
});
