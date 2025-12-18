import { rateLimit } from "express-rate-limit"


export const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutos
  max: 100, // Máx 100 peticiones por IP en ese tiempo
  message: {
    message: "Has superado el límite de peticiones. Intenta nuevamente más tarde."
  },
  standardHeaders: true, 
  legacyHeaders: false,
});

export const authLimiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutos
  max: 5, 
  message: {
    message: "Demasiados intentos. Espera unos minutos antes de intentarlo nuevamente."
  },
  standardHeaders: true,
  legacyHeaders: false,
});
