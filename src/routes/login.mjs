import  { Router } from 'express';
import passport from 'passport';


const router = Router()

router.post("/api/auth/",passport.authenticate('local'), (req,res) => {
    console.log(req.session)
    res.sendStatus(200);
});

router.get("/api/auth/status", (req,res) => {
    console.log('Inside /auth/status ednpoint');
    console.log(req.user);
    console.log(req.session);
    return (req.user) ? res.send(req.user) : res.sendStatus(401)
});

router.post("/api/auth/logout", (req,res) => {
    if(!req.user) return res.sendStatus(400);
  req.logout((err) => {
    if(err) return res.sendStatus(400); 
  });
});




// app.post("/api/auth",(req,res) => {
//  const { body: {userName, password}} = req;
// const findUser = mockUser.find((user) => user.userName === userName)
// if(!findUser || findUser.password !== password)
//      return res.status(401).send({msg: "Credentials incorrect"});

// req.session.user = findUser;
// return res.status(200).send(findUser)
// });


// app.get("/api/auth/status", (req,res) => {
//    req.sessionStore.get(req.sessionID, (err, session)=> {
//     console.log(session)
//    })
//     return req.session.user ? res.status(200).send(req.session.user)
//     : res.status(401).send({msg: " Not Authenticated"})
// })

export default router;
