const { agregarPlanAlimentacion } = require('../../services/databaseActions');

const express = require('express')
const alimentacion = express.Router()
const { verificarSesion } = require('../../controllers/middlewares');
const { sanitizarTextoForm } = require('../../controllers/funcionesGlobales');


alimentacion.post("/", verificarSesion, async(request, response) => {
    const planAlimentacion = request.body;
    const usuarioGuardado = request.usuario;

    if(!usuarioGuardado) return response.status(403).json({respuesta: false, informacion: null});

    // Se formatea el codigo ingresado desde el frontend para evitar cualquier expresion hacia el backend
    for(i in planAlimentacion) {
        planAlimentacion[i] = sanitizarTextoForm(planAlimentacion[i], /[^\p{L}\p{N}\s.,;:¿?¡!()'"-]/gu)
    }   

    const respGuardarPlan = await agregarPlanAlimentacion(planAlimentacion)
    
    if(!respGuardarPlan) return response.status(403).json({respuesta: false, informacion: null});

    response.status(200).json({respuesta: true, informacion: respGuardarPlan})
})

module.exports = alimentacion