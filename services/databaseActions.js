const { conexion } = require('./databaseConexion.js')


const obtenerUsuarioPorNombre = async (nombre) => {
    try {
        const {data, error} = await conexion
        .from('usuarios')
        .select("id, nombre, nombre_usuario, contrasena, descripcion_perfil, role")
        .eq("nombre", nombre)
        .limit(1)
    
        if (data.length > 0) return data[0]
        return null

    }catch (error) {
        console.log("Error al obtener usuario por ID:", error.message)
    }
}

// Todo Acciones con la tabla de publicaciones -----------------

const obtenerPublicaciones = async() => {
    try {
        const {data, error} = await conexion
        .from('Publicaciones')
        .select('*')

        if(data.length > 0) return data
        return null
    }catch (error) {
        console.log(error.message)
        return null
    }
}

// Recordad siempre hacer una sanitizacion de la publicacion.
const agregarPublicacion = async (id) => {
    try {
        const { data } = await conexion
        .from('Publicaciones')
        .insert()
    }catch {

    }
}

//! ------------------------------------------------------------


module.exports = {
    obtenerUsuarioPorNombre,
    obtenerPublicaciones
}