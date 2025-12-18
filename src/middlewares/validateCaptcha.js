import axios from "axios";

export const validateCaptcha = async (req, res, next) => {
  const captchaToken = req.body.captcha;
  if (!captchaToken) {
    return res.status(400).json({
      success: false,
      message: "Captcha requerido"
    });
  }
  try {
    const secretKey = process.env.SECRET_KEY_CAPTCHA;

    const response = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify`,
      null,
      {
        params: {
          secret: secretKey,
          response: captchaToken
        }
      }
    );

    const data = response.data;
    
    if (!data.success) {
      console.log(data)
      return res.status(400).json({
        success: false,
        message: "Captcha inválido"
      });
    }
    next();
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al validar captcha"
    });
  }
};
