import { fileTypeFromBuffer } from "file-type";

export const validateImageFile = async (req, res, next) => {
 
  try {
    if (!req.file) return next();

    const detectedType = await fileTypeFromBuffer(req.file.buffer);

    if (!detectedType || !detectedType.mime.startsWith("image/")) {
      return res.status(400).json({ message: "El archivo no es una imagen válida o está corrupta" });
    }

    next();
  } catch (error) {
    return res.status(500).json({ message: "Error al validar la imagen" });
  }
};
