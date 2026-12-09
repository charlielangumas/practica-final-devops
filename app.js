const express = require('express');
const obtenerSaludo = require('./saludo');

const app = express();

app.get('/', (req, res) => {
    res.status(200).send(obtenerSaludo());
});

module.exports = app;