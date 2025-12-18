import multer from "multer";

export const handleMulterErrors = (err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === "LIMIT_FILE_SIZE") {
      return res.status(400).json({ message: "La imagen supera el tamaño máximo permitido (2MB)" });
    }
    return res.status(400).json({ message: "Error en la carga del archivo", error: err.message });
  }

  if (err && err.message) {
    return res.status(400).json({ message: err.message });
  }

  next();
};
