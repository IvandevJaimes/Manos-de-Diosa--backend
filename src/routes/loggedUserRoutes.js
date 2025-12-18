import { Router } from "express";
import { getLoggedUser, patchLoggedUser} from "../controllers/loggedUsersController.js";
import { verifyToken } from "../middlewares/verifyToken.js";
import { handleMulterErrors } from "../middlewares/handleMulterErrors.js";
import { upload } from "../middlewares/imagesMulter.js";
import { validateImageFile } from "../middlewares/validateImageFile.js";
const router = Router();

router.get("/profile", verifyToken, getLoggedUser);

router.patch("/profile/update", verifyToken, upload.single("avatar"), handleMulterErrors, validateImageFile, patchLoggedUser)

export default router;
