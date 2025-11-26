//importing express, key word is require
const express = require('express');
const morgan = require('morgan');

// Set up all VARIABLES IN THE .env file
require('dotenv').config();

//http thing , either read the port # 4000 or 
const PORT = process.env.PORT || 4000;

//initializing our app
const app = express();

// console.log(process.env.NODE_ENV);

// MIDDLEWARES = assembly line workers, return back finished products
app.use(morgan('dev')); // logger = logging information or errors , everyhting
app.use(express.json()); // body parser, parsing data so we can see it in body

// ROUTES
// app.use('/api/user', require('./routes/userRoutes'));
app.use('/api/movies', require('./routes/movieRoutes'));

// Use this route to setup the API documentation
app.get('/', (req, res) => {
    res.send('Welcome to my API!');
});

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`); 
});