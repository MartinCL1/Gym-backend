const express = require('express');
const registerRoute = express.Router();
const { transporter } = require('../../services/correos')
const { enviarCodigoVerificacion, comprobarTexto } = require('../../controllers/funcionesGlobales')
const { generate, generateSecret, verify }  = require('otplib');
const { on } = require('nodemailer/lib/xoauth2');
const { crearUsuario } = require('../../services/databaseActions');

let oneTimePin = null

const regexContrasena = /^(?=.{8,}$)(?!.*[,])(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d!@#$%^&*()_+\-=[\]{};:'"\\|.<>\/\?~]+$/
const regexCorreo = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ // regex mas estricto
    

registerRoute.post('/', async (request, response) => {
    const { correo, contrasena, confirmacionContrasena } = request.body;

    const correoValido = comprobarTexto(correo, regexCorreo);
    if(!correoValido) return response.status(400).json({respuesta: false, informacion: "Correo invalido"});
    if(contrasena !== confirmacionContrasena) return response.status(400).json({respuesta: false, informacion: "Credenciales no validas."});
    const contrasenaValida = comprobarTexto(contrasena, regexContrasena)
    if (!contrasenaValida) return response.status(400).json({respuesta: false, informacion: "Credenciales no validas."});

    const otp = Math.floor(100000 + Math.random() * 900000);
    oneTimePin = otp;

    const infoEmail = {
        enviarA: correo
    }

    const respCorreo = await enviarCodigoVerificacion(transporter, otp, infoEmail)
    if(!respCorreo) return response.status(400).json({respuesta: false, informacion: "Error al enviar el codigo de verificacion"});
    response.status(200).json({ respuesta: true, informacion: "Codigo de verificacion enviado" });
})

// Verifica el codigo de verificacion
registerRoute.post('/verificar', async (request, response) => {
    const { codigo, correo, contrasena, confirmacionContrasena } = request.body;
    
    const correoValido = comprobarTexto(correo, regexCorreo);
    if(!correoValido) return response.status(400).json({respuesta: false, informacion: "Correo invalido"});
    if(contrasena !== confirmacionContrasena) return response.status(400).json({respuesta: false, informacion: "Credenciales no validas."});
    const contrasenaValida = comprobarTexto(contrasena, regexContrasena)
    if (!contrasenaValida) return response.status(400).json({respuesta: false, informacion: "Credenciales no validas."});

    const codigoString = String(oneTimePin)
    if(codigo !== codigoString) return response.status(400).json({respuesta: false, informacion: "Codigo invalido"});

    // despues de comprobar toda la  informacion esta correcta vamos a crear el usuario //

    crearUsuario(contrasena, correo, "random")
    
    response.status(200).json({ respuesta: true, informacion: "Codigo de verificacion valido" });
})

module.exports = { registerRoute }


//     correo: "",
//     contrasena: "",
//     confirmacionContrasena: ""