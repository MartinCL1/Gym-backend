const express = require("express")
const server = express()

const PORT = process.env.PORT || 3500



server.get("/", (request, response) => {
    response.send("Servidor funcionando")
})

server.listen(PORT, () => {
    console.log(`Servidor escuchando en el puerto ${PORT}`)
})