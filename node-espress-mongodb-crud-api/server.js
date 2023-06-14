const express = require('express');
const bodyParser = require('body-parser');
const mongoose = require("mongoose");
const cors = require('cors');

const app = express();
app.use(express.json());

const corsOptions = {
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept'],
    optionsSuccessStatus: 204
};

app.use(cors(corsOptions));
//app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());


const config = require('./config/config.js');

mongoose.Promise = global.Promise;

// Because we will use Model.findOneAndUpdate() function for our HTTP PUT/DELETE operations,
// we set to false the deprecated use of Mongoose `findAndModify()` in MongoDB driver's.
//mongoose.set('useUnifiedTopology', true);
//mongoose.set('useFindAndModify', false);

  mongoose.connect(config.url, {
    useNewUrlParser: true, dbName: "Cluster3ML",
    useUnifiedTopology: true,
}).then(() => {
    console.log("Successfully connected to the database");
}).catch(err => {
    console.log('Could not connect to the database. Exiting now...', err);
    process.exit();
});


//Rotta di default
app.get('/', (req, res, next) => {
    console.log('Request received for the main route');
    next();
}, (req, res) => {
    res.json({ message: 'Welcome to CRUD Node.js & Expresss & mongoose in Angular!' });
});

//Attiva tutte le possibili rotte per tutti gli endpoint REST e le loro operazioni CRUD
const productAPIEndPoint = require('./routes/product.routes.js');
app.use(productAPIEndPoint);

app.get('*', (req, res) => {
    res.status(404).send('Incorrect HTTP URL for RESTful API communication!');
});

//handler di errore globale
app.use((err, req, res, next) => {
    console.error(err.stack);

    let statusCode;
    let errorMessage;

    switch (err.status) {
        case 400:
            statusCode = 400;
            errorMessage = 'Bad Request';
            break;
        case 401:
            statusCode = 401;
            errorMessage = 'Unauthorized';
            break;
        case 403:
            statusCode = 403;
            errorMessage = 'Forbidden';
            break;
        case 404:
            statusCode = 404;
            errorMessage = 'Not Found';
            break;
        default:
            statusCode = 500;
            errorMessage = 'An error occurred during the request!';
            break;
    }

    res.status(statusCode).json({ error: errorMessage });
});


app.listen(config.serverport, () => {
    console.log('Server listening on port '+config.serverport);
});

"server.js"