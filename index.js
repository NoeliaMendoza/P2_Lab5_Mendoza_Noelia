require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PUERTO = process.env.PUERTO || 3000;

// Middleware de express para recibir datos JSON
app.use(express.json());
app.use(cors());
app.use('/auth', require('./routes/auth.routes'));
app.use('/usuarios', require('./routes/usuarios.routes'));
app.use('/productos', require('./routes/productos.routes'));

//Iniciar el servidor
app.listen(PUERTO, () => {
    console.log('Servidor ejecutandose en el puerto: ' + PUERTO);
});
