// Inicialización de la app express
const express = require('express');
const app = express();

// ruta '/'
app.get('/', (req, res) => {
  res.send('Wellcome to node server');
});

// ruta '/about'
app.get('/about', (req, res) => {
  res.sendFile(__dirname + '/views/about.html');
});

// --- API REST ---

// middleware pa aplicar CORS y que la API sía accesible
app.use('/api', require('cors')());

// middleware pa poder interpretar datos en formatu JSON
app.use(express.json());       

// ruta '/api/datos' (Simulación de sensores IoT)
app.get('/api/datos', function(req, res) {

  // datos a enviar (númberos aleatorios pa simular un sensor)
  const datosClima = {
      temperatura: (Math.random() * (30 - 15) + 15).toFixed(2),
      humedad: `${Math.floor(Math.random() * 100)}%`,
      timestamp: new Date().toISOString()
  };

  // envío de los datos en formatu JSON
  res.json(datosClima);
});

module.exports = app;