const bcrypt = require('bcrypt');
const { crearTokens } = require('./tokens.js');
const { imageKit } = require('../services/imagekit.js')
require('dotenv/config')

const crearSesion = async (usuario, usuarioIngresado, request, response) => {
    const contrasenaValida = await validarContrasena(usuarioIngresado.contrasena, usuario.contrasena);
    if (!contrasenaValida) return false;
    const validacion = await crearTokens(usuario, request, response);
    if (!validacion) return false;
    return true;
}

const validarContrasena = async (contrasenaIngresada, contrasenaGuardada) => {
    try {
        const contrasenaValida = await bcrypt.compare(contrasenaIngresada, contrasenaGuardada)
        return contrasenaValida;
    } catch (error) {
        console.log("Error al validar la contrasena:", error.message);
        return false
    }
}

const crearContrasena = async ( contrasena ) => {
  try {
    const nuevaContrasena = await bcrypt.hash(contrasena, Number(process.env.SALT_HASH))
    return nuevaContrasena
  } catch (error) {
    return null
  }
}

const subirImagen = () => {
    const authParams = imageKit.helper.getAuthenticationParameters()
    return authParams
}

// Esto es para reemplazar texto en una cadena de caracteres
const sanitizarTextoForm = (texto, regex) => {
    return texto.replace(regex, "")
}

// Mas general para comprobar texto...
const comprobarTexto = (texto, regex) => {
    return regex.test(texto);
}

const enviarCodigoVerificacion = async (transporter, codigoTemporal = 1234, infoEmail) => {
    try {
        const info = await transporter.sendMail({
            from: 'I dont know', // sender address
            to: infoEmail.enviarA, // list of recipients
            subject: `Tu codigo de verificacion es: ${codigoTemporal}`, // subject line
            html: `<div style="max-width: 500px; margin: 20px auto; padding: 20px; font-family: Arial, sans-serif; background-color: #f4f4f4; border-radius: 10px;">
  <div style="background-color: #ffffff; padding: 30px; border-radius: 8px; text-align: center;">
    <h2 style="color: #333333; margin-bottom: 10px;">
      Verificación de cuenta
    </h2>
    <p style="color: #555555; font-size: 14px;">
      Usa el siguiente código para completar tu proceso:
    </p>
    <div style="margin: 20px 0; padding: 15px; background-color: #f0f0f0; border-radius: 6px; font-size: 24px; letter-spacing: 5px; font-weight: bold; color: #222;">
      ${codigoTemporal}
    </div>
    <p style="color: #777777; font-size: 12px;">
      Este código expira en 10 minutos.
    </p>
    <p style="color: #aaaaaa; font-size: 11px; margin-top: 20px;">
      Si no solicitaste este código, puedes ignorar este mensaje.
    </p>
  </div>
</div>`
        });
        return true 
    } catch (err) {
      return false
    }
}



module.exports = { crearSesion, subirImagen, sanitizarTextoForm, enviarCodigoVerificacion, comprobarTexto, crearContrasena };