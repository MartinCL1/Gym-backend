const bcrypt = require('bcrypt');
const { crearTokens } = require('./tokens.js');
const { imageKit } = require('../services/imagekit.js')

const crearSesion = async (usuario, usuarioIngresado, request, response) => {
    const contrasenaValida = await validarContrasena(usuarioIngresado.contrasena, usuario.contrasena);
    if(!contrasenaValida) return false;
    const validacion = await crearTokens(usuario, request, response);
    if(!validacion) return false;
    return true;
}

const validarContrasena = async (contrasenaIngresada, contrasenaGuardada) => {  
    try {
        const contrasenaValida = await bcrypt.compare(contrasenaIngresada, contrasenaGuardada)
        return contrasenaValida;
    }catch (error) {
        console.log("Error al validar la contrasena:", error.message);
        return false
    }
}

const subirImagen = () => { 
  const authParams = imageKit.helper.getAuthenticationParameters()
  return authParams
}

module.exports = { crearSesion, subirImagen };