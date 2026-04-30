require('dotenv').config();

const express = require('express');
const cors = require('cors');

// Importar la base de datos (y modelos)
const { sequelize } = require('./models');

// Importar rutas
const authRoutes = require('./routes/auth.routes');
const usuarioRoutes = require('./routes/usuario.routes');
const zapatoRoutes = require('./routes/zapato.routes');
const mediaRoutes = require('./routes/media.routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// === RUTA HEALTH ===
app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true });
});

// === RUTAS DE LA API ===
app.use('/api/auth', authRoutes);
app.use('/api/usuarios', usuarioRoutes);
app.use('/api/zapatos', zapatoRoutes);
app.use('/api/medias', mediaRoutes);

// === ERROR MIDDLEWARES ===
app.use((_req, res) => {
  res.status(404).json({ message: 'Ruta no encontrada' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({
    message: err.message || 'Error interno del servidor',
  });
});

// === START SERVER ===
const startServer = async () => {
  try {
    await sequelize.authenticate();
    app.listen(PORT, () => {
      console.log(`Servidor corriendo en puerto ${PORT}`);
    });
  } catch (error) {
    console.error('No fue posible conectar a la base de datos:', error.message);
    process.exit(1);
  }
};

startServer();

module.exports = app;