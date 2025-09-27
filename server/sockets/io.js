
module.exports = (io, games) => {
    io.on('connection', socket => {
        console.log('New socket connection');

        let currentCode = null;

        socket.on('move', function(move) {
            console.log('move detected')

            io.to(currentCode).emit('newMove', move);
        });
        
        socket.on('joinGame', function(data) {
            const { code, password } = data;
            
            console.log('Join game request:', { code, hasPassword: !!password });
            
            // Check if room exists and password matches
            if (games[code]) {
                if (games[code].password && games[code].password !== password) {
                    console.log('Invalid password for room:', code);
                    socket.emit('joinError', { message: 'Invalid password' });
                    return;
                }
            }
            
            currentCode = code;
            socket.join(currentCode);
            
            if (!games[currentCode]) {
                // First player creating the room
                games[currentCode] = {
                    password: password || null,
                    players: 1,
                    createdAt: new Date()
                };
                console.log('Room created:', currentCode, 'with password:', !!password);
                socket.emit('roomCreated', { code: currentCode });
                return;
            }
            
            // Second player joining existing room
            if (games[currentCode].players === 1) {
                games[currentCode].players = 2;
                console.log('Second player joined:', currentCode);
                io.to(currentCode).emit('startGame');
            } else {
                console.log('Room is full:', currentCode);
                socket.emit('joinError', { message: 'Room is full' });
            }
        });

        socket.on('disconnect', function() {
            console.log('socket disconnected');

            if (currentCode) {
                console.log('Player disconnected from room:', currentCode);
                io.to(currentCode).emit('gameOverDisconnect');
                delete games[currentCode];
            }
        });

    });
};