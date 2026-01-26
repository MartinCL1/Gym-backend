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
        if(!refreshTokenStatus) return request.usuario = null
        const {id, nombre, nombre_usuario } = refreshTokenStatus;
        const refreshUsuario = {id, nombre, nombre_usuario}
        const accessTokenCreado = crearAccessToken(refreshUsuario, request, response)
        if (accessTokenCreado) return request.usuario = accessTokenCreado
        
    } catch (error) {
        return response.status(401).json({ respuesta: "Token invalido o expirado" });
    }
}

module.exports = { verificarSesion };