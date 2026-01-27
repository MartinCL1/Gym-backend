const { verificarToken,  crearRefreshToken, crearAccessToken } = require("./tokens");
require('dotenv/config')

const verificarSesion = (request, response, next) => {
    const accessToken = request.cookies.accessToken;
    const refreshToken = request.cookies.refreshToken

    try {
        const accessTokenStatus = verificarToken(accessToken);
        if(accessTokenStatus) {
            request.usuario = accessTokenStatus;
            return next()
        }

        const refreshTokenStatus = verificarToken(refreshToken);
        console.log(refreshTokenStatus)
        if(!refreshTokenStatus) {
            request.usuario = null
            return next()
        }

        
        const {id, nombre, nombre_usuario } = refreshTokenStatus;
        const refreshUsuario = {id, nombre, nombre_usuario}
        const accessTokenCreado = crearAccessToken(refreshUsuario, request, response)
        
        if (accessTokenCreado) return request.usuario = accessTokenCreado
        return next()
    } catch (error) {
        console.log('entra aca')
        return request.usuario = null
    }
}

module.exports = { verificarSesion };