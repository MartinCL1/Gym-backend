const express = require('express')
require('dotenv/config')
const { imageKit } = require('../../services/imagekit')

const rutaImagen = express.Router()

rutaImagen.use()

rutaImagen.get("/api/imagekit/auth", (req, res) => {
  const authParams = imageKit.getAuthenticationParameters();
  console.log(authParams)
      res.json(authParams);
});

module.exports = rutaImagen;