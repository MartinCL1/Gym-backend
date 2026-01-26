const express = require("express")
const server = express()
const PORT = process.env.PORT || 3500
const loginRoute = require('./Routes/auth/login.js')
const cookieParser = require('cookie-parser')

server.use(express.json())
server.use(cookieParser())

// Definicion de rutas...
server.use('/login', loginRoute)

server.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})