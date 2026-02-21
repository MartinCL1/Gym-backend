const express = require('express')
const publicaciones = express.Router()
const { verificarSesion } = require('../../controllers/middlewares');
const { obtenerPublicaciones, agregarPublicacion } = require('../../services/databaseActions');

publicaciones.use(verificarSesion);

publicaciones.get('/', async (request, response) => {
    const usuarioGuardado = request.usuario;
    if(!usuarioGuardado) return response.status(403).json({respuesta: false, informacion: null});
    const publicacionesR = await obtenerPublicaciones();
    console.log(publicacionesR) 
    response.status(200).json({respuesta: true, informacion: publicacionesR})
})

// Crear una peticion
publicaciones.post('/', async(request, response) => { 
    const usuarioGuardado = request.usuario; 
    const publicacion = request.body;

    console.log("usuario guardado: ", usuarioGuardado)
    console.log("publicacion guardada: ", publicacion)

    const { key, ...nuevaPublicacion } = publicacion

    console.log('Nueva publicacion a guardad: ', nuevaPublicacion)

    if(!usuarioGuardado) return response.status(403).json({respuesta: false, informacion: null}); 
    const respuestaAgregarPublicacion = await agregarPublicacion(usuarioGuardado.id, publicacion);    
    
    if(!respuestaAgregarPublicacion) return response.status(403).json({respuesta: false, informacion: null});
    
    response.status(200).json({respuesta: true, informacion: respuestaAgregarPublicacion})
})

module.exports = publicaciones;