import express from "express";
import { isAuth, LogInUser, registerUser } from "../controller/user.js";
import { checkAuth } from "../middlewares/checkAuth.js";
import { loginSchema, registerSchema } from "../validators/user.js";

const router = express.Router();

router.post("/register", registerSchema, registerUser);
router.post("/login", loginSchema , LogInUser)
router.get("/me", checkAuth, isAuth);

export default router;