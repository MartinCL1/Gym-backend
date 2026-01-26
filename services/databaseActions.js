const { conexion } = require('./databaseConexion.js')


const obtenerUsuarioPorNombre = async (nombre) => {
    try {
        const {data, error} = await conexion
        .from('usuarios')
        .select("id, nombre, nombre_usuario, contrasena")
        .eq("nombre", nombre)
        .limit(1)
    
        if (data.length > 0) return data[0]
        return null

    }catch (error) {
        console.log("Error al obtener usuario por ID:", error.message)
    }
}




module.exports = {
    obtenerUsuarioPorNombre
}