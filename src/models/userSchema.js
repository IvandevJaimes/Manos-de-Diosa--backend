import Joi from "joi";

export const userSchema = Joi.object({
  id: Joi.string().uuid().optional(),
  name: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .pattern(/^[a-zA-ZÀ-ÿ\s]+$/)
    .required()
    .messages({
      "string.empty": "El nombre es obligatorio",
      "string.min": "El nombre debe tener al menos {#limit} caracteres",
      "string.max": "El nombre debe tener como máximo {#limit} caracteres",
      "string.pattern.base": "El nombre solo puede contener letras y espacios"
    }),
  lastname: Joi.string()
    .trim()
    .min(2)
    .max(50)
    .pattern(/^[a-zA-ZÀ-ÿ\s]+$/)
    .required()
    .messages({
      "string.empty": "El apellido es obligatorio",
      "string.min": "El apellido debe tener al menos {#limit} caracteres",
      "string.max": "El apellido debe tener como máximo {#limit} caracteres",
      "string.pattern.base": "El apellido solo puede contener letras y espacios"
    }),
  username: Joi.string()
    .alphanum()
    .min(3)
    .max(30)
    .required()
    .messages({
      "string.empty": "El nombre de usuario es obligatorio",
      "string.alphanum": "El nombre de usuario solo puede contener letras y números",
      "string.min": "El nombre de usuario debe tener al menos {#limit} caracteres",
      "string.max": "El nombre de usuario debe tener como máximo {#limit} caracteres"
    }),
  email: Joi.string()
    .email({ tlds: { allow: false } })
    .required()
    .messages({
      "string.empty": "El correo electrónico es obligatorio",
      "string.email": "El correo electrónico no es válido"
    }),
  password: Joi.string()
    .min(8)
    .max(64)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])[A-Za-z\d@$!%*?&.]+$/)
    .required()
    .messages({
      "string.empty": "La contraseña es obligatoria",
      "string.min": "La contraseña debe tener al menos {#limit} caracteres",
      "string.max": "La contraseña debe tener como máximo {#limit} caracteres",
      "string.pattern.base": "La contraseña debe tener al menos una mayúscula, una minúscula, un número y un símbolo."
    }),
  avatar: Joi.string()
    .uri({ scheme: ["http", "https"] })
    .allow(null, "")
    .optional()
    .messages({
      "string.uri": "El avatar debe ser una URL válida"
    }),
  phone: Joi.string()
    .pattern(/^(?:\+54)?9?\d{10}$/)
    .allow(null, "")
    .optional()
    .messages({
      "string.pattern.base": "El teléfono debe ser válido en Argentina, por ejemplo: +54911XXXXXXXX o 113XXXXXXXX"
    }),
});
