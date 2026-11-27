
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const { Pool } = require('pg')

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// PostgreSQL connection
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// Database error handling
pool.on('error', (error) => {
  console.error('Unexpected database error:', error.message)
})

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
const authRoutes = require('./auth')
app.use('/api/auth', authRoutes)
const cartRoutes = require('./cart')
app.use('/api/cart', cartRoutes)
const orderRoutes = require('./orders')
app.use('/api/orders', orderRoutes)

const adminRoutes = require('./admin')
app.use('/api/admin', adminRoutes)
const complaintRoutes = require('./complaints')
app.use('/api/complaints', complaintRoutes)

// Public products routes
const productRoutes = require('./products')
app.use('/api/products', productRoutes)

const chatbotRoutes = require('./chatbot')
app.use('/api/chatbot', chatbotRoutes)

// Start server
const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})

