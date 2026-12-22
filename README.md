# Plataforma de Eventos e Inscripciones

API REST para publicar charlas y talleres de tecnología y gestionar las inscripciones de sus asistentes.

El proyecto se construye por etapas. Hasta ahora incluye la base arquitectónica y el registro seguro de usuarios. Todavía no incluye login ni gestión de eventos.

## Temática

Charlas y talleres tech: encuentros con fecha, lugar y cupo limitado, como una charla sobre arquitectura de software o un taller de Node.js.

## Tecnologías

- Node.js 20.19 o superior, con módulos ESM
- Express 5
- MongoDB con Mongoose
- bcrypt para el hash de contraseñas
- dotenv
- `node:test` para los tests
- Prettier para el formato del código

## Instalación

```bash
git clone https://github.com/AGCondori95/proyecto-eventos.git
cd proyecto-eventos
npm install
```

## Variables de entorno

Crea tu archivo `.env` a partir del ejemplo:

```bash
cp .env.example .env
```

| Variable     | Descripción                                    | Obligatoria | Valor por defecto |
| ------------ | ---------------------------------------------- | ----------- | ----------------- |
| `PORT`       | Puerto del servidor                            | No          | `8080`            |
| `NODE_ENV`   | Entorno de ejecución                           | No          | `development`     |
| `MONGO_URL`  | Conexión a MongoDB, local o Atlas              | Sí          | Ninguno           |
| `JWT_SECRET` | Clave para firmar los tokens JWT (aún sin uso) | No          | Ninguno           |

El archivo `.env` no se sube al repositorio.

## Ejecución

```bash
npm start
```

El servidor se conecta a MongoDB y queda disponible en `http://localhost:8080`, o en el puerto que indique `PORT`. Si falta `MONGO_URL` o la base no responde, no arranca.

Para correr los tests (no necesitan una base de datos):

```bash
node --test tests/health.test.js tests/events.test.js tests/sessions.test.js tests/register.test.js tests/models.test.js tests/hash.test.js
```

## Estructura de carpetas

```
proyecto-eventos/
├── src/
│   ├── app.js            # Configura Express
│   ├── server.js         # Conecta a MongoDB y levanta el servidor
│   ├── config/           # Variables de entorno
│   ├── routes/           # Definición de rutas
│   ├── controllers/      # Manejo de peticiones y respuestas
│   ├── services/         # Validaciones y lógica de negocio
│   ├── repositories/     # Abstracción del acceso a datos
│   ├── dao/              # Consultas a MongoDB
│   ├── models/           # Modelos User y Event
│   ├── middlewares/      # Manejo de errores
│   └── utils/            # Hash de contraseñas con bcrypt
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

El registro recorre las capas en este orden: ruta → controller → service → repository → DAO → modelo.

## Rutas disponibles

| Método | Ruta                     | Descripción                           | Estado              |
| ------ | ------------------------ | ------------------------------------- | ------------------- |
| GET    | `/api/health`            | Indica que el servidor está activo    | `200`               |
| GET    | `/api/events`            | Lista los eventos (vacía por ahora)   | `200`               |
| POST   | `/api/sessions/register` | Registra un usuario                   | `201`, `400`, `409` |
| POST   | `/api/sessions/login`    | Inicio de sesión, aún no implementado | `501`               |

## Registro de usuarios

`POST /api/sessions/register` recibe un JSON con estos campos, todos obligatorios:

| Campo        | Tipo   | Reglas                                                                   |
| ------------ | ------ | ------------------------------------------------------------------------ |
| `first_name` | string | No puede estar vacío                                                     |
| `last_name`  | string | No puede estar vacío                                                     |
| `email`      | string | Formato válido y único. Se guarda sin espacios alrededor y en minúsculas |
| `password`   | string | Mínimo 8 caracteres, máximo 72 bytes                                     |

El rol siempre es `user`: si el body incluye `role`, se ignora. La contraseña se guarda hasheada con bcrypt y nunca aparece en la respuesta.

### Cómo probarlo

Con el servidor levantado:

```bash
curl -i -X POST http://localhost:8080/api/sessions/register \
  -H "Content-Type: application/json" \
  -d '{"first_name":"Ana","last_name":"Pérez","email":"Ana@Mail.com ","password":"Secreta123"}'
```

Respuesta `201`:

```json
{
  "status": "success",
  "payload": {
    "id": "665f2a...",
    "first_name": "Ana",
    "last_name": "Pérez",
    "email": "ana@mail.com",
    "role": "user"
  }
}
```

Al repetir el mismo comando, responde `409`:

```json
{ "status": "error", "message": "El email ya está registrado" }
```

### Errores

| Estado | Mensaje                                          | Causa                                       |
| ------ | ------------------------------------------------ | ------------------------------------------- |
| `400`  | `Faltan campos obligatorios`                     | Un campo falta, está vacío o no es un texto |
| `400`  | `El email no tiene un formato válido`            | Por ejemplo, `ana-mail.com`                 |
| `400`  | `La contraseña debe tener al menos 8 caracteres` | Contraseña demasiado corta                  |
| `400`  | `La contraseña es demasiado larga`               | Supera los 72 bytes                         |
| `400`  | `JSON mal formado`                               | El cuerpo no es un JSON válido              |
| `409`  | `El email ya está registrado`                    | Ya existe un usuario con ese email          |
