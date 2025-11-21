const express = require('express');
const morgan = require('morgan');

require('dotenv').config();

const PORT = process.env.PORT || 4000;

const app = express();

// ======= MIddlewares =======
app.use(morgan('dev')); //logger
app.use(express.json());    //body parser

// ======= Routes =======
app.use('/api', require('./routes/movieRoutes'))

app.get('/', (req,res) => {
    res.send('Welcome to my API!')
})


app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`)
})