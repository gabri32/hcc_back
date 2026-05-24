import dotenv from 'dotenv';
dotenv.config();
import cors  from 'cors';
import https from 'https';
import express from 'express';
import sequelize from './db/database.js';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
app.use(express.json());
app.use(cors());

// Servir archivos estáticos de uploads
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
//apis
import auth from './routes/auth.routes.js';
import permisos from './routes/permisos.routes.js';
import { verifyToken } from './middlewares/auth.middleware.js';

const PORT = process.env.PORT || 3000;
app.use('/auth', auth);
app.use('/permisos', verifyToken, permisos);

// Auto-ping cada 2 minutos (120000 ms)
setInterval(() => {
  https.get("https://uniforce.onrender.com", (res) => {
    console.log(`Ping enviado, status code: ${res}`);
  }).on("error", (err) => {
    console.error("Error en auto-ping:", err.message);
  });
}, 720000);
const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('Base de datos conectada');

    app.listen(PORT, () => {
      console.log(`Servidor en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('Error al conectar la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();
