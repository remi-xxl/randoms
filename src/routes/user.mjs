import { Router } from "express";
import { query, validationResult, checkSchema, matchedData } from "express-validator";
import { mockUser } from "../utils/constant.mjs";
import { createValidationSchema } from "../utils/createUserValidation.mjs";
import {resloveIndexByUserId} from '../utils/middleware.mjs'
import { User } from "../mongoose/schemas/user.mjs";
import { hashPassword } from "../utils/helpers.mjs";
import { getUserByIdHandler } from "../handlers/users.mjs";
const router = Router();

router.get("/api/users",query("filter")
    .isString()
    .notEmpty()
    .isLength({ min: 3, max: 32})
    .withMessage("must be atleast 3-10 character"),
  (req, res) => {
 console.log(req.session.id);   
console.log(req.session);
req.sessionStore.get(req.session.id, (err,sessionDate)=> {
    if(err){
        console.log(err);
        throw err;
    }

     console.log("Insidie session store Get")
    console.log(sessionDate);
} );
    const result = validationResult(req);
    if(!result.isEmpty()) {
      return res.status(400)
    }
    // console.log(result);
    const {
      query: { filter, value },
    } = req;
    if (!filter && !value) return res.send(mockUser);
    if (filter && value)
      return res.send(mockUser.filter((user) => user[filter].includes(value)));
    return res.send(mockUser);
  },);



//  router.post("/api/users",resloveIndexByUserId, checkSchema(createValidationSchema), (req, res) => {
//    const result = validationResult(req);
//    console.log(result);
//    if (!result.isEmpty()) return res.status(400).send({ errors: result.array });
 
//    const data = matchedData(req);
//    console.log(data);
//    const newuser = { id: mockUser[mockUser.length - 1].id + 1, ...req.body };
//    return res.status(201).send(newuser);
//  });
 
router.post("/api/users",checkSchema(createValidationSchema) ,async (req, res) => {
  const result = validationResult(req);
  if(!result.isEmpty()) return res.send(result.array());
  try {
    const data = matchedData(req)
  data.password = await  hashPassword(data.password)
   const newUser = new User(data);
     const savedUser = await newUser.save();
     return res.status(201).send(savedUser)
  } catch (error) {
    return res.sendStatus(400)
  }
 
})

router.get("/api/users/:id", resloveIndexByUserId, getUserByIdHandler);
//  router.get("/api/users/:id",resloveIndexByUserId, (req, res) => {
//   const parsedId = parseInt(req.params.id);
//   if (isNaN(parsedId)) return res.status(400).send({ msg: "Bad Request" });

//   const findUser = mockUser.find((user) => user.id === parsedId);
//   if (!findUser) return res.status(404).send({ msg: "User Not Found " });

//   return res.status(200).json(findUser);
// });
 router.patch("/api/users/:id",resloveIndexByUserId, (req, res) => {
  const {
    body,
    params: { id },
  } = req;
  const parsedId = parseInt(id);
  if (isNaN(parsedId)) return res.sendStatus(400);

  const findUserIndex = mockUser.find((user) => user.id === parsedId);
  if (findUserIndex === -1) return res.sendStatus(404);
  mockUser[findUserIndex] = { ...mockUser[findUserIndex], ...body };
})

  export default router;