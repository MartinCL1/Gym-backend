const { crearContrasena } = require('../controllers/funcionesGlobales.js')
const { conexion } = require('./databaseConexion.js')

// --------------------------- ACCIONES PARA EL USUARIO
const obtenerUsuarioPorNombre = async (nombre) => {
    try {
        const { data, error } = await conexion
            .from('usuarios')
            .select("id, nombre, nombre_usuario, contrasena, descripcion_perfil, role")
            .eq("nombre", nombre)
            .limit(1)

        if (data.length > 0) return data[0]
        return null
    } catch (error) {
        console.log("Error al obtener usuario por ID:", error.message)
    }
}

const crearUsuario = async (contrasena, correo, nombreUsuario = "usuariorandom") => {
    const contrasenaHash = await crearContrasena(contrasena);
    const usuario = {
        nombre: nombreUsuario,
        nombre_usuario: nombreUsuario,
        contrasena: contrasenaHash,
        role: "member"
    }

    try {
        const { data } = await conexion
            .from('usuarios')
            .insert(usuario)
            .select()

        if (data.length > 0) return true
        return null
    } catch (error) {
        console.log(error.message)
        return null;
    }
}


// ----------------------------- ACCIONES PARA LAS PUBLICACIONES.
const obtenerPublicaciones = async () => {
    try {
        const { data, error } = await conexion
            .from('Publicaciones')
            .select("publicador, interacciones, comentarios, guardado, descripcion, imagen, titulo, key")
        if (data.length > 0) return data
        return null
    } catch (error) {
        return null
    }
}

const agregarPublicacion = async (id, publicacion) => {
    const publicacionCompleta = { ...publicacion, id_usuario: id }

    try {
        const { data } = await conexion
            .from('Publicaciones')
            .insert(publicacionCompleta)
            .select()
        console.log("datos: ", [data])
        return data
    } catch (error) {
        return null
    }
}

//! ------------------------------------------------------------



//------------------------------------ METODOS PARA ALMACENAR ALIMENTACION PLAN

const agregarPlanAlimentacion = async (planAlimentacion) => {

    try {
        const { data } = await conexion
            .from('Recetas')
            .insert(planAlimentacion)
            .select()

        return data
    } catch (error) {
        console.log(error.message)
    }
}

module.exports = {
    obtenerUsuarioPorNombre,
    obtenerPublicaciones,
    agregarPublicacion,
    agregarPlanAlimentacion,
    crearUsuario
}