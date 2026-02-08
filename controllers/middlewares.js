const { verificarToken, crearTokens } = require("./tokens");
require('dotenv/config')

const verificarSesion = (request, response, next) => {
    const accessToken = request.cookies.accessToken;
    const refreshToken = request.cookies.refreshToken

    try {
        if(!accessToken) { // Si no hay un token de acceso creamos uno.
            const refreshTokenStatus = verificarToken(refreshToken);
            if(!refreshTokenStatus) {
                request.usuario = null
                return next()
            }

            const {id, nombre, nombre_usuario } = refreshTokenStatus;
            const refreshUsuario = {id, nombre, nombre_usuario }
            const tokensCreados = crearTokens(refreshUsuario, request, response)
            if (tokensCreados) {
                request.usuario = refreshUsuario
                return next()
            }
            return next()
        }
        const accessTokenStatus = verificarToken(accessToken);
        if(accessTokenStatus) {
            request.usuario = accessTokenStatus;
            return next()
        }
    
    } catch (error) {
        return request.usuario = null
    }
}

module.exports = { verificarSesion };