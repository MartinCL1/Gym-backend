require('dotenv/config')
const express = require("express")
const server = express()
const PORT = process.env.PORT || 3500
const loginRoute = require('./Routes/auth/login.js')
const publicacionesRoute = require('./Routes/publicaciones/publicaciones.js')
const imageRoute = require('./Routes/images/imagenes.js')
const alimentacionRoute = require('./Routes/alimentacion/alimentacion.js')
const { registerRoute } = require('./Routes/auth/register.js')


const cookieParser = require('cookie-parser')
const cors = require('cors')
server.use(express.json())
server.use(cors({credentials: true, origin: "http://localhost:5173"}))
server.use(cookieParser())

// Definicion de rutas...
server.use('/login', loginRoute)
server.use('/registro', registerRoute)
server.use('/publicaciones', publicacionesRoute)
server.use('/imagenes', imageRoute)
server.use('/alimentacion', alimentacionRoute)

server.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})