import { Router } from "express";
import userRouter from './user.mjs';
import productRouter from './products.mjs';
import loginRouter from './login.mjs';

const router = Router();

router.use(userRouter)
router.use( productRouter)
router.use(loginRouter)
export default router;
