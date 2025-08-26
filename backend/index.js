const express = require('express')
const dotenv = require('dotenv').config()
const cors = require('cors')
const cookieParser = require('cookie-parser')
const userRoutes = require('./routes/userRoutes.js')
const companyRoutes = require('./routes/companyRoutes.js')

const dbConnect = require('./config/db.js')
dbConnect()

const app = express()

//Middleware
const corsOptions = {
    origin: 'https://localhost:5173',
    credentials: true
}
app.use(cors(corsOptions))
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use(cookieParser())


//Routes
// app.use('/api/auth', authRouts)
app.use('/api/users', userRoutes)
app.use('/api/company', companyRoutes)

//Start Server
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
    console.log(`Server running at ${PORT}`);
    
})
