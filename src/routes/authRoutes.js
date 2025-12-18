import express from "express";
import { authRegister, authLogin, recoveryRequest, recoveryReset } from "../controllers/authController.js"
import { validateResetCode } from "../middlewares/validateRecoveryCode.js";
import { upload } from "../middlewares/imagesMulter.js";
import { handleMulterErrors } from "../middlewares/handleMulterErrors.js";
import { validateImageFile } from "../middlewares/validateImageFile.js";
import { validateCaptcha } from "../middlewares/validateCaptcha.js";

const router = express.Router();

router.post("/auth/register",upload.single("avatar"), handleMulterErrors, validateImageFile, authRegister);

router.post("/auth/login", validateCaptcha, authLogin);

router.post("/auth/recover", recoveryRequest);

router.patch("/auth/recover/reset", validateResetCode, recoveryReset)

export default router;
