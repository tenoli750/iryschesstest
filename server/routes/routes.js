module.exports = app => {
    // Get games object from app locals
    const games = app.locals.games;

    // API Routes for separate frontend
    app.get('/api/health', (req, res) => {
        res.json({ 
            status: 'OK', 
            timestamp: new Date().toISOString(),
            games: Object.keys(games).length 
        });
    });

    app.get('/api/games', (req, res) => {
        console.log('API /api/games called, games object:', games);
        console.log('Games keys:', Object.keys(games));
        console.log('Games object type:', typeof games);
        console.log('Games object contents:', JSON.stringify(games, null, 2));
        
        if (!games || Object.keys(games).length === 0) {
            console.log('No games found, returning empty list');
            return res.json({ 
                activeGames: [],
                totalGames: 0 
            });
        }
        
        const gameList = Object.keys(games).map(code => {
            const game = games[code];
            console.log(`Processing game ${code}:`, game);
            return {
                code: code,
                players: game.players || 1,
                hasPassword: !!game.password,
                createdAt: game.createdAt
            };
        });
        
        console.log('Returning game list:', gameList);
        
        res.json({ 
            activeGames: gameList,
            totalGames: gameList.length 
        });
    });

    app.get('/api/game/:code', (req, res) => {
        const code = req.params.code;
        if (games[code]) {
            res.json({ 
                code: code,
                exists: true,
                players: games[code].players || 1,
                hasPassword: !!games[code].password
            });
        } else {
            res.status(404).json({ 
                code: code,
                exists: false,
                message: 'Game not found' 
            });
        }
    });

    // Original frontend routes (optional - for testing)
    app.get('/', (req, res) => {
        res.render('index');
    });

    app.get('/white', (req, res) => {
        res.render('game', {
            color: 'white'
        });
    });
    
    app.get('/black', (req, res) => {
        // Don't validate room existence here - let Socket.IO handle it
        // The room will be created when the first player connects
        res.render('game', {
            color: 'black'
        });
    });
};