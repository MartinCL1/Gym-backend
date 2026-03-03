const jwt = require("jsonwebtoken");

const verificarToken = (token) => {
  try {
    const tokenValido = jwt.verify(token, process.env.JWT_SECRET_KEY);
    return tokenValido;
  } catch (error) {
    console.log("Ocurrio un error en verificar el token", error.message);
    return false;
  }
};

const crearTokens = (usuario, request, response) => {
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

    const accessToken = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "5h",
    });

    response
      .cookie("refreshToken", refreshToken, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .cookie("accessToken", accessToken, {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
        maxAge: 5 * 60 * 60 * 1000,
      })
      
      return true
  } catch (error) {
    return false;
  }
};

module.exports = {
  crearTokens,
  verificarToken
};
