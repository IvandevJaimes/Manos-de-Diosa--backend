import { decodeJwt } from "../utilities/decodeJwt.js";
import { searchUser } from "../utilities/searchUser.js";
import { uploadToCloudinary, deleteFromCloudinary } from "../utilities/cloudinary.js";
import { db } from "../database/db.js";

export const getLoggedUser = async (req, res) => {
  const token = req.headers.authorization;
  const payload = await decodeJwt(token)
  if (!payload){
    return res.status(401).json({ data: null, message: "Token inválido o no proporcionado" });
  }
  const id = payload.id;
  try {
    const data = await searchUser(id);

    if (data.length === 0) {
      return res
        .status(404)
        .json({ data: null, message: "El usuario con esa ID no existe" });
    }
    const { email, username, phone, name, lastname, avatar } = data[0] || {};

    const userData = { email, username, phone, name, lastname, avatar };
    res
      .status(200)
      .json({ data: userData, message: "Usuario encontrado" });
  } catch (error) {
    res
      .status(500)
      .json({ data: null, message: "Error obteniendo el usuario" });
  }
};

export const patchLoggedUser = async (req, res) => {

  let fields = {};

  if (req.body.fields) {
    try {
      fields = JSON.parse(req.body.fields);
    } catch (err) {
      return res.status(400).json({
        data: null,
        message: "Formato inválido en 'fields'"
      });
    }
  }

  const token = req.headers.authorization;
  const payload = decodeJwt(token);

  if (!payload) {
    return res.status(401).json({
      data: null,
      message: "Token inválido o no proporcionado"
    });
  }

  const id = payload.id;

  if (!req.file && Object.keys(fields).length === 0) {
    return res.status(400).json({
      data: null,
      message: "No se enviaron campos para actualizar"
    });
  }

  const allowed = ["username", "email", "phone"];
  const keys = Object.keys(fields).filter(k => allowed.includes(k));
  const values = keys.map(k => fields[k]);

  try {
    const data = await searchUser(id);
    if (data.length === 0) {
      return res.status(404).json({
        data: null,
        message: "El usuario no existe"
      });
    }

    let newAvatarUrl = null;
    let newPublicId = null;

    if (req.file) {
      const uploaded = await uploadToCloudinary(
        req.file.buffer,
        req.file.originalname
      );

      newAvatarUrl = uploaded.secure_url;
      newPublicId = uploaded.public_id;

      if (data[0].publicIdAvatar) {
        await deleteFromCloudinary(data[0].publicIdAvatar);
      }

      keys.push("avatar", "publicIdAvatar");
      values.push(newAvatarUrl, newPublicId);
    }

    const setQuery = keys.map(k => `${k} = ?`).join(", ");

    await db.query(
      `UPDATE users SET ${setQuery} WHERE id = ?`,
      [...values, id]
    );

    return res.json({
      data: { updatedFields: keys },
      message: "Datos actualizados correctamente"
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      data: null,
      message: "Error actualizando los datos"
    });
  }
};
