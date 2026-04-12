# Manos de Diosa – Backend

## Descripción

Backend de una plataforma web de servicios de belleza especializada en manicura, diseño de uñas, lifting de pestañas y diseño de cejas. Proporciona API REST para gestión de usuarios, autenticación, perfiles y servicios.

**Estado:** Proyecto funcional y estructurado. Cancelado por el cliente pero disponible para ser retomado.

## Tecnologías Utilizadas

### Runtime y Framework
- **Node.js** - Entorno de ejecución JavaScript
- **Express** - Framework web para HTTP
- **Morgan** - Logger de requests

### Seguridad
- **JWT** (jsonwebtoken) - Autenticación con tokens
- **bcrypt** - Encriptación de contraseñas
- **CORS** - Control de acceso entre orígenes
- **express-rate-limit** - Limitador de intentos por IP

### Base de Datos
- **MySQL2** - Cliente MySQL para Node.js

### Validación
- **Joi** - Validación de esquemas
- **joi-i18n** - Internacionalización de mensajes de validación

### Manejo de Archivos y Almacenamiento
- **Multer** - Middleware para carga de archivos
- **file-type** - Detección de tipo de archivo
- **Cloudinary** - Almacenamiento en la nube para imágenes

### Comunicación
- **Nodemailer** - Envío de correos electrónicos
- **nodemailer-mjml** - Template engine para emails
- **Axios** - Cliente HTTP para peticiones

### Localización
- **i18n** - Internacionalización y multiidioma

## Instalación

### Requisitos
- Node.js v18+
- MySQL
- npm o yarn
- Cuentas en: Cloudinary, Google Captcha

### Pasos

1. Clonar repositorio e instalar dependencias
```bash
git clone [URL]
cd manosDeDiosaBackend
npm install
```

2. Configurar variables de entorno
```bash
cp .env.example .env
```

## Scripts

- `npm run dev` - Iniciar en modo desarrollo
- `npm run build` - Compilar con esbuild
- `npm start` - Iniciar en producción

## Estructura del Proyecto

```
src/
├── controllers/        # Lógica de negocio
├── routes/            # Definición de endpoints
├── middlewares/       # Validación, autenticación, manejo de errores
├── models/            # Esquemas de validación con Joi
├── services/          # Servicios externos (email transporter)
├── utilities/         # Funciones auxiliares reutilizables
├── database/          # Conexión a MySQL
├── templates/         # Plantillas HTML para emails
└── index.js          # Punto de entrada
```

## Endpoints Principales

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/refresh` - Renovar token JWT
- `POST /api/auth/recovery` - Solicitar recuperación de contraseña
- `POST /api/auth/reset-password` - Cambiar contraseña

### Usuarios
- `GET /api/users` - Obtener perfil (requiere token)
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario
- `POST /api/users/:id/upload-image` - Subir foto de perfil

### Usuarios Conectados
- `GET /api/logged-users` - Obtener lista de usuarios activos (solo admin)
- `DELETE /api/logged-users/:id` - Cerrar sesión de un usuario

---
