const express  = require('express')
const http     = require('http')
const socketio = require('socket.io')
const path     = require('path')
const Sockets  = require('./sockets')
const cors     = require('cors')

class Server {

    constructor() {
        this.app  = express()
        this.port = process.env.PORT

        // HTTP Server
        this.server = http.createServer(this.app)

        // COnfiguraciones de sockets
        this.io = socketio(this.server, { /* Configuraciones de socketio */ })
    }

    middlewares() {
        // Desplegar el directorio público
        this.app.use( express.static(path.resolve(__dirname, '../public')) )
        // CORS
        this.app.use(cors())
    }

    configureSockets() {
        new Sockets(this.io)
    }

    execute() {
        // Inicializar Middlewares
        this.middlewares()

        // Inicializar Sockets
        this.configureSockets()

        // Inicializar el Server
        this.server.listen(this.port, () => {
            console.log('Servidor corriendo en el puerto:', this.port)
        })
    }
}

module.exports = Server