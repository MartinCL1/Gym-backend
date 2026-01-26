const bcrypt = require('bcrypt');
const { crearTokens } = require('./tokens.js');

const crearSesion = async (usuario, usuarioIngresado, request, response) => {
    console.log("guardado", usuario)
    console.log("ingresado",usuarioIngresado)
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


module.exports = { crearSesion };