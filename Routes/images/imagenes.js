const express = require('express')
require('dotenv/config')
const { imageKit } = require('../../services/imagekit')
const { verificarSesion }  = require('../../controllers/middlewares')

const rutaImagen = express.Router()
rutaImagen.use(verificarSesion)

rutaImagen.get("/auth", (req, res) => {
  const authParams = imageKit.getAuthenticationParameters();
  console.log(authParams)
  res.json(authParams);
});

module.exports = rutaImagen;