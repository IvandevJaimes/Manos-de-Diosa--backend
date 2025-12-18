import { searchUserByCredentials } from "../utilities/searchUser.js";
import { isResetCodeValid } from "../utilities/validateDateExpiredCode.js";

export const validateResetCode = async (req, res, next) => {
  const { email, emailCode } = req.body;

  if (!email || !email.trim()) {
    return res.status(400).json({ message: "El email es obligatorio" });
  }

  if (!emailCode || !emailCode.trim()) {
    return res.status(400).json({ message: "No se proporcionó ningún código de recuperación" });
  }

  try {
    const users = await searchUserByCredentials(email.trim());
    if (users.length === 0) {
      return res.status(400).json({ message: "No se encontró ningún usuario con ese email" });
    }

    const user = users[0];
    const emailCodeUser = parseInt(emailCode.trim());
    const resetCode = parseInt(user.reset_code);
    const expireCode = user.reset_code_expires;

    if (!isResetCodeValid(expireCode)) {
      return res.status(400).json({ message: "El código ha expirado" });
    }

    if (emailCodeUser !== resetCode) {
      return res.status(400).json({ message: "El código ingresado es incorrecto" });
    }

    req.user = user; 
    next();

  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Error validando el código de recuperación" });
  }
};
