
const jwt = require('jsonwebtoken')
const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// Verify login token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Authentication token required',
    })
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET)
    next()
  } catch (error) {
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }
}

// Verify admin role from database
const requireAdmin = async (req, res, next) => {
  try {
    const result = await pool.query(
      'SELECT role FROM users WHERE id = $1',
      [req.user.id]
    )

    if (result.rows.length === 0 || result.rows[0].role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: 'Admin access denied',
      })
    }

    next()
  } catch (error) {
    console.error('ADMIN AUTH ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Admin verification failed',
    })
  }
}

module.exports = {
  authenticateToken,
  requireAdmin,
}
