
const express = require('express')
const pool = require('./db')

const router = express.Router()


// GET ALL PRODUCTS
router.get('/', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT id, name, category, price, old_price, description, image, stock FROM products ORDER BY id ASC'
    )

    res.json({
      success: true,
      products: result.rows
    })
  } catch (error) {
    console.error('PUBLIC PRODUCTS ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not load products'
    })
  }
})

module.exports = router
