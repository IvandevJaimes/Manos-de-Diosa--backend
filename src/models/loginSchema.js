import Joi from "joi";

export const loginSchema = Joi.object({
    password: Joi.string()
      .required()
      .messages({
        "string.empty": "La contraseña es obligatoria",
      }),
    identifier: Joi.string()
      .required()
      .messages({
        "string.empty": "El identificador es obligatorio",
      })
      .trim()
      .custom((value, helpers) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const usernamePattern = /^[a-zA-Z0-9]{3,30}$/;
        if (!emailPattern.test(value) && !usernamePattern.test(value)) {
          return helpers.message(
            "El identificador debe ser un correo electrónico o un nombre de usuario válido"
          );
        }
        return value;
      }),

  }).unknown(true); 
  