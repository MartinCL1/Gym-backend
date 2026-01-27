const jwt = require('jsonwebtoken')

const crearAccessToken = (usuario, request, response) => {
  const { id, nombre, nombre_usuario } = usuario;

  const payload = {
    id,
    nombre,
    nombre_usuario,
  };

  try {
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "5h",
    });

    response.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 5 * 60 * 60 * 1000,
    }).send()

    return response.json({data: true})
  } catch (error) {
    console.log("Error al crear el access token.", error.message);
    return false;
  }
};

const crearRefreshToken = (usuario, request, response) => {
  const { id, nombre, nombre_usuario } = usuario;
  const payload = {
    id,
    nombre,
    nombre_usuario,
  };

  try {
    const refreshToken = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "7d",
    });

    response.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      maxAge: 7 * 24 * 60 * 60 * 1000,
    }).send();

    return true;
  } catch (error) {
    console.log("Error al crear el refresh token.");
    return false;
  }
};

const verificarToken = (token) => {
  try {
    const tokenValido = jwt.verify(token, process.env.JWT_SECRET_KEY);
    return tokenValido
  }catch (error) {
    console.log('Ocurrio un error en verificar el token', error.message)
    return false
  }
}

const crearTokens = (usuario, request, response ) => {
    const accessTokenCreado = crearAccessToken(usuario, request, response);
    const refreshTokenCreado = crearRefreshToken(usuario, request, response);

    return accessTokenCreado && refreshTokenCreado;
}

module.exports = { crearTokens, crearRefreshToken, crearAccessToken, verificarToken };
