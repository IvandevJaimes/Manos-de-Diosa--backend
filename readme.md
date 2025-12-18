🎨 Manos de Diosa – Backend
---
⚠️ Estado del Proyecto
---
PROYECTO CANCELADO – Este proyecto fue cancelado por el cliente. Sin embargo, el backend se mantiene funcional, correctamente estructurado y preparado para ser retomado a futuro en caso de continuar el desarrollo.
---
📋 Descripción

Manos de Diosa es el backend de una plataforma web de servicios de belleza especializada en manicura, diseño de uñas, lifting de pestañas y diseño de cejas.
La API se encarga de la gestión de usuarios, autenticación, perfiles, servicios y agendamiento de citas, proporcionando endpoints seguros y escalables para su consumo desde el frontend.

El backend está desarrollado siguiendo buenas prácticas de arquitectura, con una clara separación de responsabilidades, manejo centralizado de errores y preparación para integrarse con aplicaciones web modernas.
---
## 🚀 Características Principales

- ✅ **Lenguaje** JavaScript
- ✅ **Autenticación segura** con JWT (JSON Web Tokens)
- ✅ **Gestión de usuarios** con validación y recuperación de contraseña
- ✅ **Sistema de roles** (usuario regular y administrador)
- ✅ **Subida de imágenes** integrada con Cloudinary
- ✅ **Validación de captcha** para seguridad adicional
- ✅ **Limitador de intentos** por IP para prevenir ataques
- ✅ **Sistema de envío de emails** para recuperación de contraseña
- ✅ **Códigos de recuperación** con validación de fecha de expiración

---

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js** - Entorno de ejecución JavaScript
- **Express.js** - Framework web minimalista
- **JWT** - Autenticación y autorización
- **Multer** - Manejo de carga de archivos
- **Cloudinary** - Almacenamiento en la nube para imágenes
- **Nodemailer** - Envío de correos electrónicos
- **Joi** - Validación de esquemas

### Base de Datos
- **MySQL** - Sistema de gestión de base de datos relacional

### Seguridad
- **bcrypt** - Encriptación de contraseñas
- **CORS** - Control de acceso entre orígenes
- **Limitadores de IP** - Protección contra ataques por fuerza bruta
- **Validación de captcha** - Protección adicional contra bots

---

## 📁 Estructura del Proyecto

```
backend/
├── src/
│   ├── controllers/          # Controladores de la aplicación
│   │   ├── authController.js         # Autenticación
│   │   ├── userController.js         # Gestión de usuarios
│   │   └── loggedUsersController.js  # Usuarios conectados
│   │
│   ├── routes/               # Rutas de la API
│   │   ├── authRoutes.js
│   │   ├── userRoutes.js
│   │   └── loggedUserRoutes.js
│   │
│   ├── middlewares/          # Middlewares personalizados
│   │   ├── verifyToken.js            # Verificación de JWT
│   │   ├── validateImageFile.js      # Validación de imágenes
│   │   ├── imagesMulter.js           # Configuración de Multer
│   │   ├── handleMulterErrors.js     # Manejo de errores de Multer
│   │   ├── validateCaptcha.js        # Validación de captcha
│   │   ├── ipLimiters.js             # Limitadores por IP
│   │   ├── idValidator.js            # Validación de IDs
│   │   └── validateRecoveryCode.js   # Validación de códigos de recuperación
│   │
│   ├── models/               # Esquemas de validación (Joi)
│   │   ├── userSchema.js
│   │   ├── loginSchema.js
│   │   └── passwordSchema.js
│   │
│   ├── utilities/            # Funciones auxiliares
│   │   ├── generateJwt.js            # Generación de tokens JWT
│   │   ├── decodeJwt.js              # Decodificación de JWT
│   │   ├── cloudinary.js             # Configuración de Cloudinary
│   │   ├── generateID.js             # Generación de IDs únicos
│   │   ├── sendEmail.js              # Envío de emails
│   │   ├── searchUser.js             # Búsqueda de usuarios
│   │   ├── checkDuplicateUsers.js    # Validación de duplicados
│   │   ├── generateRandomNumber.js   # Generación de números aleatorios
│   │   ├── saveResetCode.js          # Guardado de códigos de reset
│   │   └── validateDateExpiredCode.js # Validación de código expirado
│   │
│   ├── services/             # Servicios externos
│   │   └── emailTransporter.js       # Configuración de correo
│   │
│   ├── templates/            # Plantillas HTML para emails
│   │   └── recoveryEmailTemplate.html
│   │
│   ├── database/             # Conexión a base de datos
│   │   └── db.js
│   │
│   └── index.js              # Punto de entrada principal
│
├── public/                   # Archivos estáticos
├── .env.example              # Variables de entorno (ejemplo)
├── package.json              # Dependencias del proyecto
└── readme.md                 # Este archivo
```

---

## 🔧 Instalación

### Prerrequisitos
- Node.js (v14 o superior)
- npm o yarn
- MySQL
- Cuenta en Cloudinary
- Cuenta de correo electrónico para envío de emails

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   cd backend
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   - Copiar `.env.example` a `.env`
   ```bash
   cp .env.example .env
   ```
   - Completar las variables requeridas (ver sección de [Configuración](#-configuración))

4. **Crear la base de datos**
   ```bash
   mysql -u [DB_USER] -p < [SCRIPT_DE_BD]
   ```

5. **Iniciar el servidor**
   ```bash
   npm start
   ```

El servidor estará disponible en `http://localhost:[PUERTO]`

---

## ⚙️ Configuración

### Variables de Entorno (.env)

Copia el archivo `.env.example` y completa las siguientes variables:

```env
# Base de Datos MySQL
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=tu_contraseña
DB_NAME=manos_de_diosa

# Cloudinary (Para almacenamiento de imágenes)
CLOUDINARY_CLOUD_NAME=tu_cloud_name
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret

# JWT (Autenticación)
JWT_SECRET=tu_clave_secreta_super_segura
JWT_SECRET_ADMIN=tu_clave_secreta_admin

# Correo Electrónico
EMAIL_USER=tu_email@gmail.com
EMAIL_PASS=tu_contraseña_app

# Google Captcha
SECRET_KEY_CAPTCHA=tu_clave_secreta_captcha
CAPTCHA_URL=https://www.google.com/recaptcha/api/siteverify
```

---

## 📡 Rutas de la API

### Autenticación
- `POST /api/auth/register` - Registrar nuevo usuario
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/refresh` - Renovar token JWT
- `POST /api/auth/recovery` - Solicitar recuperación de contraseña
- `POST /api/auth/reset-password` - Restablecer contraseña

### Usuarios
- `GET /api/users` - Obtener perfil de usuario (requiere token)
- `PUT /api/users/:id` - Actualizar información de usuario
- `DELETE /api/users/:id` - Eliminar cuenta de usuario
- `POST /api/users/:id/upload-image` - Subir foto de perfil

### Usuarios Conectados
- `GET /api/logged-users` - Obtener lista de usuarios activos (solo admin)
- `DELETE /api/logged-users/:id` - Cerrar sesión de un usuario

---

## 🔐 Seguridad

- ✅ Contraseñas encriptadas con bcrypt
- ✅ Autenticación con JWT
- ✅ Validación de captcha en formularios sensibles
- ✅ Limitadores de intentos por IP
- ✅ Validación de datos con Joi
- ✅ CORS configurado
- ✅ Tokens con expiración
- ✅ Códigos de recuperación con fecha de expiración

---

## 📧 Sistema de Emails

El sistema envía emails para:
- Confirmación de registro
- Recuperación de contraseña

Las plantillas HTML personalizadas están en `src/templates/`

---

## 🐛 Manejo de Errores

- Validación de entrada con mensajes descriptivos
- Manejo de errores de Multer para cargas de archivos
- Códigos HTTP apropiados
- Respuestas de error consistentes

---

## 📝 Scripts Disponibles

```bash
# Iniciar servidor en desarrollo
npm start

# Iniciar servidor con nodemon (recarga automática)
npm run dev

# Ver logs
npm run logs
```

---

## 📞 Soporte y Contacto

Para preguntas o sugerencias relacionadas con este proyecto, contactar al equipo de desarrollo.

---
