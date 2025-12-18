import { db } from "../database/db.js";
import { generateID } from "../utilities/generateID.js";
import { userSchema } from "../models/userSchema.js";
import { loginSchema } from "../models/loginSchema.js";
import { checkDuplicateParams } from "../utilities/checkDuplicateUsers.js";
import { uploadToCloudinary } from "../utilities/cloudinary.js";
import { searchUserByCredentials } from "../utilities/searchUser.js";
import { generateToken, adminToken } from "../utilities/generateJwt.js";
import { generateRandomNumber } from "../utilities/generateRandomNumber.js"
import { sendEmail } from "../utilities/sendEmail.js";
import { saveResetCode } from "../utilities/saveResetCode.js";
import { passwordSchema } from "../models/passwordSchema.js";
import bcrypt from "bcrypt";

export const authRegister = async (req, res) => {

  let avatar = null;
  let publicIdAvatar = null;

  if (req.file) {
    try {
      const result = await uploadToCloudinary(req.file.buffer, req.file.originalname);
      avatar = result.secure_url;
      publicIdAvatar = result.public_id

      if (result.error) {
        return res.status(500).json({ message: result.error});
      }
    } catch (error) {
      return res.status(500).json({ message: "Error al subir la imagen" });
    }
  }

  const { error, value } = userSchema.validate(req.body);

  if (Object.keys(value).length === 0) {
    return res.status(400).json({ message: "No se proporcionaron datos" });
  }

  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    });
  }

  const { name, lastname, password, email, username, phone } = value;

  const hashedPassword = await bcrypt.hash(password, 10);
  const id = generateID();

  const duplicateErrors = await checkDuplicateParams(email, username);
  if (duplicateErrors.length > 0) {
    return res.status(409).json({
      message: "Usuario ya existente",
      details: duplicateErrors,
    });
  }

  try {
    await db.query(
      "INSERT INTO users (id, name, lastname, password, email, username, avatar, phone, publicIdAvatar) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
      [id, name, lastname, hashedPassword, email, username, avatar, phone, publicIdAvatar]
    );

    const token = generateToken({ id });
    return res.status(201).json({
      message: "Usuario registrado exitosamente",
      token
    });
  } catch (error) {
    res.status(500).json({ message: "No se pudo registrar el usuaio" });
  }
};

export const authLogin = async (req, res) => {
  const userValues = {
    identifier: req.body.identifier,
    password: req.body.password
  }
  let token = null;
  const { error, value } = loginSchema.validate(userValues);

  if (Object.keys(value).length === 0) {
    return res.status(400).json({ message: "No se proporcionaron datos" });
  }

  if (error) {
    return res.status(400).json({
      message: error.details[0].message
    });
  }

  const { identifier, password } = value;

  try {
    const users = await searchUserByCredentials(identifier);
    if (!users || users.length === 0) {
      return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }
    
    const user = users[0];
    const passwordMatch = await bcrypt.compare(password, user.password);
    if (!passwordMatch) {
      return res.status(401).json({ message: "Usuario o contraseña incorrectos" });
    }

    if (user.adminRole === 1) {
      token = adminToken({
        id: user.id,
      });

    }else{
      token = generateToken({
        id: user.id,
     });
    }

    return res.status(200).json({ message: "Inicio de sesión exitoso", token });
  } catch (err) {

    return res.status(500).json({ message: "Error al iniciar sesión" });
  }
};

export const recoveryRequest = async (req, res) => {
  const { email } = req.body;

  if (!email || !email.trim()) {
    return res.status(400).json({ message: "No se proporcionó un correo electrónico de recuperación" });
  }

  try {
    const users = await searchUserByCredentials(email.trim());
    const user = users[0];
    let code = null;
    let expiry = null;
    let name = null;
    let minutes = 5;
    let subject = "Solicitud de recuperación de contraseña";

    if (!user) {
      return res.status(400).json({ message: "No hay ningún usuario registrado con ese correo electrónico" });
    }

    const resetCode = generateRandomNumber();
    await saveResetCode(user.id, resetCode, minutes);

    await sendEmail(
      email,
      subject,
      code = resetCode,
      expiry = `${minutes} minutos`,
      name = user.name
    );

    return res.status(200).json({ message: "Código de recuperación enviado exitosamente. Expira en 5 minutos." });

  } catch (err) {
    console.log(err);
    return res.status(500).json({ message: "Error al procesar la solicitud de recuperación" });
  }
};

export const recoveryReset = async (req, res) => {
  const { newPassword } = req.body;
  const userId = req.user.id;

  if (!newPassword || !newPassword.trim()) {
    return res.status(400).json({ message: "No se proporcionó ninguna contraseña nueva" });
  }

  const { error } = passwordSchema.validate({ password: newPassword });

  if (error) {
    return res.status(400).json({
      message: error.details[0].message,
    });
  }

  try {
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const [result] = await db.query(
      "UPDATE users SET password = ? WHERE id = ?",
      [hashedPassword, userId]
    );

    if (result.affectedRows === 0) {
      return res.status(400).json({ message: "Usuario no encontrado" });
    }

    await saveResetCode(userId);

    return res.status(200).json({ message: "Contraseña cambiada correctamente" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Ocurrió un error al cambiar la contraseña" });
  }
};