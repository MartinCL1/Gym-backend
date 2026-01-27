const express = require('express');
const login = express.Router();
const { obtenerUsuarioPorNombre } = require('../../services/databaseActions.js')
const { verificarSesion } = require('../../controllers/middlewares.js')
const { crearSesion } = require('../../controllers/funcionesGlobales.js')

login.get('/', verificarSesion, async (request, response) => {
    console.log( "el access nuevo: ", request.cookies.accessToken)
    if(!request.usuario) return response.status(403).json({respuesta: "No se permitio el acceso"});
    console.log("usuario del login",request.usuario)
    response.status(200).json({respuesta: "Se permitio el acceso"})
})

// TOdo La validacion de la contrasena se puede hacer en un middleware aparte para ahorrar
// Todo la carga del controlador login.
login.post('/', async (request, response) => {  // Creamos y guardamos la sesion
    const usuarioIngresado = request.body;
    console.log(usuarioIngresado);
    const usuario = await obtenerUsuarioPorNombre(usuarioIngresado.nombre_usuario)
    if(!usuario) return response.status(404).json({ respuesta: false });
    const sesion = await crearSesion(usuario, usuarioIngresado, request, response)

    if(sesion) return response.status(200).json({ respuesta: "Sesion creada correctamente" });
    return response.status(500).json({ respuesta: "Error al crear la sesion" });
})

module.exports = login;