# Plataforma de Eventos e Inscripciones

API REST para publicar charlas y talleres de tecnología y gestionar las inscripciones de sus asistentes.

El proyecto se construye por etapas. Esta primera entrega contiene la base arquitectónica: servidor, configuración, capas y rutas iniciales. Todavía no incluye base de datos ni autenticación.

## Temática

Charlas y talleres tech: encuentros con fecha, lugar y cupo limitado, como una charla sobre arquitectura de software o un taller de Node.js.

## Tecnologías

- Node.js 20 o superior, con módulos ESM
- Express 5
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

| Variable     | Descripción                                    | Valor por defecto |
| ------------ | ---------------------------------------------- | ----------------- |
| `PORT`       | Puerto del servidor                            | `8080`            |
| `NODE_ENV`   | Entorno de ejecución                           | `development`     |
| `MONGO_URL`  | Conexión a MongoDB (aún sin uso)               | Ninguno           |
| `JWT_SECRET` | Clave para firmar los tokens JWT (aún sin uso) | Ninguno           |

El archivo `.env` no se sube al repositorio.

## Ejecución

```bash
npm start
```

El servidor queda disponible en `http://localhost:8080`, o en el puerto que indique `PORT`.

Para correr los tests:

```bash
node --test tests/health.test.js tests/events.test.js tests/sessions.test.js tests/models.test.js
```

## Estructura de carpetas

```
proyecto-eventos/
├── src/
│   ├── app.js            # Configura Express
│   ├── server.js         # Levanta el servidor
│   ├── config/           # Variables de entorno
│   ├── routes/           # Definición de rutas
│   ├── controllers/      # Manejo de peticiones y respuestas
│   ├── services/         # Lógica de negocio (vacía por ahora)
│   ├── repositories/     # Abstracción del acceso a datos (vacía por ahora)
│   ├── dao/              # Acceso directo a datos (vacía por ahora)
│   ├── models/           # Modelos User y Event
│   ├── middlewares/      # Middlewares propios (vacía por ahora)
│   └── utils/            # Funciones auxiliares (vacía por ahora)
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## Rutas disponibles

| Método | Ruta                  | Descripción                           | Estado |
| ------ | --------------------- | ------------------------------------- | ------ |
| GET    | `/api/health`         | Indica que el servidor está activo    | `200`  |
| GET    | `/api/events`         | Lista los eventos (vacía por ahora)   | `200`  |
| POST   | `/api/sessions/login` | Inicio de sesión, aún no implementado | `501`  |

`GET /api/health`

```json
{ "status": "ok", "message": "Servidor activo" }
```

`GET /api/events`

```json
{ "status": "success", "payload": [] }
```

`POST /api/sessions/login`

```json
{ "status": "error", "message": "Login no implementado" }
```
