import { Router } from "express";
import {
  loginUser,
  registerUser,
  getUsers,
  changePassword,
} from "../controllers/user.controllers.js";

const router = Router();

router.post("/registerUser", registerUser);
router.post("/loginUser", loginUser);
router.get("/getUsers", getUsers);
router.post("/changePassword", changePassword);

export default router;
