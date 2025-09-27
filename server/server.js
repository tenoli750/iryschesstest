const http = require('http'),
      path = require('path'),
      express = require('express'),
      handlebars = require('express-handlebars'),
      socket = require('socket.io'),
      cors = require('cors');

const config = require('../config');

const myIo = require('./sockets/io'),
      routes = require('./routes/routes');

const app = express(),
      server = http.Server(app),
      io = socket(server, {
        cors: {
          origin: "*", // Allow all origins for development
          methods: ["GET", "POST"]
        }
      });

// Enable CORS for all routes
app.use(cors({
  origin: "*", // Configure this to your frontend domain in production
  credentials: true
}));

// Parse JSON bodies
app.use(express.json());

// Create shared games object
const games = {};

// Make games available to routes
app.locals.games = games;

server.listen(config.port);

// Initialize socket handler with games object
myIo(io, games);

console.log(`Server listening on port ${config.port}`);

// Optional: Keep the original frontend (for testing)
const Handlebars = handlebars.create({
  extname: '.html', 
  partialsDir: path.join(__dirname, '..', 'front', 'views', 'partials'), 
  defaultLayout: false,
  helpers: {}
});
app.engine('html', Handlebars.engine);
app.set('view engine', 'html');
app.set('views', path.join(__dirname, '..', 'front', 'views'));
app.use('/public', express.static(path.join(__dirname, '..', 'front', 'public')));

routes(app);