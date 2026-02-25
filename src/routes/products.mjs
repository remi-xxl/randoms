import { Router } from "express";

const router = Router()

router.get("/api/products", (req,res) => {

    console.log(req.headers.cookie);
    console.log(req.cookies);
    //still have to comeback here later
    console.log(req.signedCookies)
    if(req.signedCookies.hello && req.signedCookies.hello === 'world')
    return res.send([
        {
     id: 123,
     name:"money"
        },{}
    ])
    return res.status(403).send({ msg: 'sorry . you need the correct cookie'});
});

export default router;