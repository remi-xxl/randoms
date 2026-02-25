import { mockUser } from "./constant.mjs";
export const resloveIndexByUserId =(req,res, next) => {
    const { params: { id}} = req;
      console.log("req.params.id:", req.params.id); 

    const parsedId = parseInt(id) 
    if(isNaN(parsedId)) return res.sendStatus(400)
   const findUserIndex = mockUser.findIndex((user) => user.id === parsedId);
if(findUserIndex === -1) return res.sendStatus(404);
req.findUserIndex = findUserIndex;
next();    
}


export default resloveIndexByUserId;