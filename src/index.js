import express from "express";
import morgan from "morgan";
import cors from "cors";
import userRoutes from "./routes/userRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import loggedUserRoutes from "./routes/loggedUserRoutes.js";

//iniciar aplicacion
const app = express();

//configuraciones
const PORT = process.env.PORT || 5000; //se toma el puerto desde las variables de entorno o el 5000 por defecto

//middlewares
app.use(morgan("dev")); //genera console.log de las request

app.use(cors()); //cross origin resource sharing: permite que el backend sea consumido desde otro origen (frontend)

app.use(express.json()); //permite que el backend entienda json en las requests

//rutas
app.use(userRoutes)

app.use(authRoutes)

app.use(loggedUserRoutes);


//iniciar servidor
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
