import Joi from "joi";

export const passwordSchema = Joi.object({
  password: Joi.string()
    .min(8)
    .max(64)
    .pattern(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&.])/)
    .required()
    .messages({
      "string.empty": "La contraseña es obligatoria",
      "string.min": "La contraseña debe tener al menos {#limit} caracteres",
      "string.max": "La contraseña debe tener como máximo {#limit} caracteres",
      "string.pattern.base": "La contraseña debe tener al menos una mayúscula, una minúscula, un número y un símbolo."
    })
});

