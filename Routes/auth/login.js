const express = require('express');
const   login = express.Router();
const { obtenerUsuarioPorNombre } = require('../../services/databaseActions.js')
const { verificarSesion } = require('../../controllers/middlewares.js')
const { crearSesion } = require('../../controllers/funcionesGlobales.js')

login.get('/', verificarSesion, async (request, response) => {
    const usuarioGuardado = request.usuario;
    if(!usuarioGuardado) return response.status(403).json({respuesta: false, informacion: usuarioGuardado});
    // la sesion puede estar creada pero que pasa si el usuario fue eliminado?
    // se busca en la base de datos la informacion para evitar accesos no deseados.|||
    const usuarioEncontrado = await obtenerUsuarioPorNombre(usuarioGuardado.nombre)
    const {contrasena, ...usuario} = usuarioEncontrado

    response.status(200).json({respuesta: true, informacion: usuario})
})


// Todo La validacion de la contrasena se puede hacer en un middleware aparte para ahorrar
// Todo la carga del controlador login.
login.post('/', async (request, response) => {  // Creamos y guardamos la sesion
    const usuarioIngresado = request.body;
    console.log(usuarioIngresado)
    const usuario = await obtenerUsuarioPorNombre(usuarioIngresado.nombre_usuario)
    if(!usuario) return response.status(404).json({ respuesta: false });
    const sesion = await crearSesion(usuario, usuarioIngresado, request, response)
    console.log("respuesta sesion: ", sesion)
    if(sesion) return response.status(200).json({ respuesta: true });

    return response.status(500).json({ respuesta: false });
})

module.exports = login;