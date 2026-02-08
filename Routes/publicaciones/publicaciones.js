const express = require('express')
const publicaciones = express.Router()
const { verificarSesion } = require('../../controllers/middlewares');
const { obtenerPublicaciones } = require('../../services/databaseActions');

publicaciones.use(verificarSesion);

publicaciones.get('/', async (request, response) => {
    const usuarioGuardado = request.usuario;
    console.log('usuario guardado: ', usuarioGuardado)
    if(!usuarioGuardado) return response.status(403).json({respuesta: false, informacion: null});
    const publicacionesR = await obtenerPublicaciones();
    console.log(publicacionesR)
    response.status(200).json({respuesta: true, informacion: publicacionesR})
})

// Crear una peticion
publicaciones.post('/', async(request, response) => {
    const usuarioGuardado = request.usuario;
    const publicacion = request.body;
    console.log("usuario desde POST publicaciones: ", usuarioGuardado);
    if(!usuarioGuardado) return response.status(403).json({respuesta: false, informacion: null});
    const respuestaAgregarPublicacion = agregarPublicacion(usuarioGuardado.id, publicacion)
    console.log(respuestaAgregarPublicacion);

    response.status(200).json({respuesta: true, informacion})
})

module.exports = publicaciones;