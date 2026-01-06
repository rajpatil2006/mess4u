const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')

const authRoutes = require('./Routes/auth')
const messRoutes = require('./Routes/mess')

dotenv.config()

const app = express()
const port = process.env.PORT || 5000
const mongoUri = process.env.MONGODB_URI

// Middleware
app.use(cors())
app.use(express.json())
app.use(bodyParser.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/mess', messRoutes)

// Health check
app.get('/health', (req, res) => res.json({ status: 'ok' }))

// DB connection and server start
async function start() {
  try {
    if (!mongoUri) {
      throw new Error('MONGODB_URI is not set in .env')
    }

    await mongoose.connect(mongoUri, { dbName: 'mess4u' })
    console.log('MongoDB connected')

    app.listen(port, () => {
      console.log(`Server running on port ${port}`)
    })
  } catch (err) {
    console.error('Startup error:', err.message)
    process.exit(1)
  }
}

start()

