const express = require('express');
const logger       = require('./middlewares/logger');
const errorHandler = require('./middlewares/errorHandler');
const routes       = require('./routes/index');

const app = express();

// --- Middlewares globales ---
app.use(express.json());
app.use(logger);

// --- Rutas del BFF ---
app.use('/api', routes);

// --- Health check ---
app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// --- Manejo de rutas no encontradas ---
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Ruta no encontrada.' });
});

// --- Error handler (siempre al final) ---
app.use(errorHandler);

module.exports = app;

//se deben hacer las siguientes tareas para completar el proyecto:
//1. Crear el archivo .env con las variables de entorno necesarias (PORT, TRIVIA_API_BASE_URL, TRIVIA_API_TIMEOUT). (ya hecho)
//2. Implementar el servicio TriviaService para consumir la API de Open Trivia DB.
//3. Implementar los controladores para manejar las rutas de preguntas y categorías.
//4. Agregar validaciones y manejo de errores en los controladores.
//5. Probar la aplicación utilizando Postman o cualquier cliente HTTP para asegurarse de que las rutas funcionan correctamente.
