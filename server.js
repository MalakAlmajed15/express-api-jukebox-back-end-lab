const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv').config()
const app = express()
mongoose.connect(process.env.DB_URI)
const trackRoutes = require('./routes/trackRoutes')
const cors = require('cors')

mongoose.connection.on('connected', () => {
    console.log('Connected to mongoDB')
})

app.use(cors({origin: 'http://localhost:5173'}))
app.use(express.json()) 
app.use('/tracks', trackRoutes) 

// listening on port 3000
app.listen(3000, () => {
    console.log('Listening on port 3000') 
})
