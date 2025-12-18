export const idValidator = (req, res, next) => {
    const { id } = req.params;
  
    if (!id || id.trim() === "" || isNaN(id)) {
      return res.status(400).json({ message: "Debe proporcionar una ID válida" });
    }
  
    next();
  };
  