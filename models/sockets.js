
class Sockets {

    constructor(io) {
        this.io = io;
        this.socketEvents();
    }

    socketEvents() {
        // On connection
        this.io.on('connection', (socket) => {
            // Escuchar evento mensaje-para-servidor
            socket.on('mensaje-para-servidor', (data) => {
                console.log(data);

                this.io.emit('mensaje-del-servidor', data);
            });
        });
    }

}

module.exports = Sockets;