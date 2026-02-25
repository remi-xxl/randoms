import { mockUser } from "../utils/constant.mjs";
export const getUserByIdHandler =  (req,res) => {
    const {findUserIndex} = req
   const findUser = mockUser[findUserIndex];
      if (!findUser) return res.status(404).send({ msg: "User Not Found " });
    
      return res.status(200).send(findUser);
}