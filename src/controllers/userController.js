import { db } from "../database/db.js";
import { generateID } from "../utilities/generateID.js";
import { userSchema } from "../models/userSchema.js";
import { checkDuplicateParams } from "../utilities/checkDuplicateUsers.js";
import { searchUser } from "../utilities/searchUser.js";

export const getUser = async (_, res) => {
  try {
    const [data] = await db.query("SELECT * FROM users");
    if (data.length === 0)
      return res
        .status(204)
        .json({ data: null, message: "No hay usuarios registrados" });
    res.status(200).json({ data, message: "Usuarios obtenidos correctamente" });
  } catch (error) {
    res.status(500).json({ data: null, message: "Error obteniendo usuarios" });
  }
};

export const getUserById = async (req, res) => {
  const { id } = req.params;
  try {
    const data = await searchUser(id);

    if (data.length === 0) {
      return res
        .status(404)
        .json({ data: null, message: "El usuario con esa ID no existe" });
    }
    res
      .status(200)
      .json({ data: data, message: "Usuario encontrado" });
  } catch (error) {
    res
      .status(500)
      .json({ data: null, message: "Error obteniendo el usuario" });
  }
};

export const postUser = async (req, res) => {
  const { error, value } = userSchema.validate(req.body, { abortEarly: false });

  if (Object.keys(value).length === 0) {
    return res
      .status(400)
      .json({message: "No se proporcionaron datos" });
  }

  if (error) {
    return res.status(400).json({
      message: error.details.map((err) => err.message),
    });
  }

  const { name, lastname, password, email, username, avatar, phone } = value;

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
      "INSERT INTO users (id, name, lastname, password, email, username, avatar, phone) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [id, name, lastname, password, email, username, avatar, phone]
    );
    return res.status(201).json({
      message: "Usuario añadido correctamente"
    });
  } catch (error) {
    res.status(500).json({message: "Error al añadir el usuario" });
  }
};

export const deleteUser = async (req, res) => {
  const { id } = req.params;

  const data = await searchUser(id);

  if (data.length === 0) {
    return res.status(404).json({data: null, message: "El usuario con esa ID no existe" });
  }

  try {
    await db.query("DELETE FROM users WHERE id = ?", [id]);
    return res.status(200).json({data: id, message: "Usuario eliminado correctamente" });
  } catch (error) {
    return res.status(500).json({data: null, message: "Error al eliminar el usuario" });
  }
};

export const putUser = async (req, res) => {
  const { id } = req.params;
  console.log(id);

  const user = await searchUser(id);

  if (user.length === 0) {
    return res.status(404).json({message: "El usuario con esa ID no existe" });
  }

  const { error, value } = userSchema.validate(req.body, {
    abortEarly: false,
    presence: "optional",
  });

  if (!value || Object.keys(value).length === 0) {
    return res
      .status(400)
      .json({message: "No se proporcionaron datos para actualizar" });
  }

  if (error) {
    return res.status(400).json({
      message: error.details.map((err) => err.message),
    });
  }

  const { name, lastname, password, email, username, avatar, phone } = value;

  const duplicateErrors = await checkDuplicateParams(email, username, id);
  if (duplicateErrors.length > 0) {
    return res.status(409).json({
      message: "Usuario ya existente",
      details: duplicateErrors,
    });
  }

  try {
    await db.query(
      "UPDATE users SET name = ?, lastname = ?, password = ?, email = ?, username = ?, avatar = ?, phone = ? WHERE id = ?",
      [name, lastname, password, email, username, avatar, phone, id]
    );
    return res
      .status(200)
      .json({message: "Usuario actualizado correctamente" });
  } catch (error) {
    return res.status(500).json({message: "Error al actualizar el usuario" });
  }
};
