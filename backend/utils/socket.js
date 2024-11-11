const { Server } = require('socket.io');


const initializeSocket = (io) => {
    io.on('connection', (socket) => {
        console.log('A user connected');

        socket.emit('message', 'Welcome to the server!');

        socket.on('getRecommendation', (data) => {
            console.log('Received data:', data);
            // Handle recommendation logic as needed
        });

        socket.on('disconnect', () => {
            console.log('User disconnected');
        });
    });
};

module.exports = { initializeSocket };
