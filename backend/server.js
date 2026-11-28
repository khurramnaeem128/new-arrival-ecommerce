
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')

dotenv.config()

const pool = require('./db')

const app = express()

// CORS Configuration
if (!process.env.VERCEL) {
  const allowedOrigins = [
    'http://localhost:5173',
    'http://localhost:5175',
  ]

  app.use(cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
      } else {
        callback(new Error(`CORS blocked for origin: ${origin}`))
      }
    },
    credentials: true,
  }))
}
// Middleware
app.use(express.json())

// Home route
app.get('/', (req, res) => {
  res.send('New Arrival Backend is running!')
})

// Database health check
app.get('/api/health', async (req, res) => {
  try {
    const result = await pool.query('SELECT NOW()')

    res.status(200).json({
      success: true,
      message: 'Database connected successfully!',
      database: process.env.DB_NAME,
      time: result.rows[0].now,
    })
  } catch (error) {
    console.error('DATABASE ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Database connection failed',
      error: error.message,
      code: error.code || 'UNKNOWN',
    })
  }
})

// Authentication routes
app.use('/api/auth', require('./auth'))

// Product routes
app.use('/api/products', require('./products'))

// Cart routes
app.use('/api/cart', require('./cart'))

// Order and checkout routes
app.use('/api/orders', require('./orders'))

// Admin dashboard routes
app.use('/api/admin', require('./admin'))

// Complaint routes
app.use('/api/complaints', require('./complaints'))

// Chatbot routes
app.use('/api/chatbot', require('./chatbot'))

// Global error handler
app.use((err, req, res, next) => {
  console.error('SERVER ERROR:', err.message)

  res.status(500).json({
    success: false,
    message: 'Internal server error',
  })
})

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`New Arrival Backend running on port ${PORT}`)
})
