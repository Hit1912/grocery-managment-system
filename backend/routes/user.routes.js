import express from "express";
import {
  checkAuth,
  loginUser,
  logout,
  registerUser,
  updateProfile,
} from "../controller/user.controller.js";
import authUser from "../middlewares/authUser.js";
import { upload } from "../config/multer.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/is-auth", authUser, checkAuth);
router.get("/logout", authUser, logout);
router.post("/update", authUser, upload.single("image"), updateProfile);

export default router;
