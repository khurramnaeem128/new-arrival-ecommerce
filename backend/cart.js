
const express = require('express')
const jwt = require('jsonwebtoken')
const { Pool } = require('pg')

const router = express.Router()

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// CUSTOMER AUTHENTICATION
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
  } catch {
    return res.status(403).json({
      success: false,
      message: 'Invalid or expired token',
    })
  }
}

// GET CUSTOMER CART
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        c.id,
        c.product_id,
        c.quantity,
        c.selected_color,
        c.selected_size,
        p.name,
        p.price,
        p.old_price,
        p.image,
        p.stock,
        p.category
       FROM cart c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = $1
       ORDER BY c.id DESC`,
      [req.user.id]
    )

    res.json({
      success: true,
      cart: result.rows,
    })
  } catch (error) {
    console.error('GET CART ERROR:', error.message)
    res.status(500).json({
      success: false,
      message: 'Could not load cart',
    })
  }
})

// ADD PRODUCT TO CART
router.post('/', authenticateToken, async (req, res) => {
  const client = await pool.connect()

  try {
    const productId = Number(req.body.product_id)
    const quantity = Number(req.body.quantity || 1)

    const selectedColor =
      typeof req.body.selected_color === 'string'
        ? req.body.selected_color.trim()
        : ''

    const selectedSize =
      typeof req.body.selected_size === 'string'
        ? req.body.selected_size.trim()
        : ''

    if (
      !Number.isInteger(productId) ||
      productId <= 0 ||
      !Number.isInteger(quantity) ||
      quantity <= 0
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product or quantity',
      })
    }

    // COLOUR IS REQUIRED
    if (req.body.has_colors === true && !selectedColor) {
      return res.status(400).json({
        success: false,
        message: 'Please select a product colour',
      })
    }

    if (selectedColor.length > 50 || selectedSize.length > 20) {
      return res.status(400).json({
        success: false,
        message: 'Colour or size is too long',
      })
    }

    await client.query('BEGIN')

    const product = await client.query(
      `SELECT id, name, category, stock
       FROM products
       WHERE id = $1
       FOR UPDATE`,
      [productId]
    )

    if (product.rows.length === 0) {
      await client.query('ROLLBACK')

      return res.status(404).json({
        success: false,
        message: 'Product not found',
      })
    }

    const productData = product.rows[0]
    const category = String(productData.category).toLowerCase()

    // SIZE REQUIRED FOR SHOES AND CLOTHING
    if (
      ['shoes', 'clothing'].includes(category) &&
      !selectedSize
    ) {
      await client.query('ROLLBACK')

      return res.status(400).json({
        success: false,
        message: 'Please select a product size',
      })
    }

    const stock = Number(productData.stock)

    const total = await client.query(
      `SELECT COALESCE(SUM(quantity), 0) AS quantity
       FROM cart
       WHERE user_id = $1 AND product_id = $2`,
      [req.user.id, productId]
    )

    if (Number(total.rows[0].quantity) + quantity > stock) {
      await client.query('ROLLBACK')

      return res.status(400).json({
        success: false,
        message: 'Requested quantity exceeds available stock',
      })
    }

    const existing = await client.query(
      `SELECT id, quantity
       FROM cart
       WHERE user_id = $1
         AND product_id = $2
         AND selected_color IS NOT DISTINCT FROM $3
         AND selected_size IS NOT DISTINCT FROM $4
       LIMIT 1`,
      [req.user.id, productId, selectedColor, selectedSize || null]
    )

    let result

    if (existing.rows.length > 0) {
      result = await client.query(
        `UPDATE cart
         SET quantity = quantity + $1
         WHERE id = $2
         RETURNING *`,
        [quantity, existing.rows[0].id]
      )
    } else {
      result = await client.query(
        `INSERT INTO cart
          (user_id, product_id, quantity, selected_color, selected_size)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING *`,
        [
          req.user.id,
          productId,
          quantity,
          selectedColor,
          selectedSize || null
        ]
      )
    }

    await client.query('COMMIT')

    res.status(201).json({
      success: true,
      message: 'Product added to cart',
      item: result.rows[0],
    })
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {})

    console.error('ADD CART ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not add product to cart',
    })
  } finally {
    client.release()
  }
})

// UPDATE CART ITEM QUANTITY
router.patch('/:cartItemId', authenticateToken, async (req, res) => {
  try {
    const cartItemId = Number(req.params.cartItemId)
    const quantity = Number(req.body.quantity)

    if (
      !Number.isInteger(cartItemId) ||
      cartItemId <= 0 ||
      !Number.isInteger(quantity) ||
      quantity < 1
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid cart item ID and quantity are required',
      })
    }

    const item = await pool.query(
      `SELECT c.id, c.product_id, p.stock
       FROM cart c
       JOIN products p ON p.id = c.product_id
       WHERE c.id = $1 AND c.user_id = $2`,
      [cartItemId, req.user.id]
    )

    if (item.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found',
      })
    }

    const productId = item.rows[0].product_id

    const total = await pool.query(
      `SELECT COALESCE(SUM(quantity), 0) AS quantity
       FROM cart
       WHERE user_id = $1
         AND product_id = $2
         AND id <> $3`,
      [req.user.id, productId, cartItemId]
    )

    if (
      Number(total.rows[0].quantity) + quantity >
      Number(item.rows[0].stock)
    ) {
      return res.status(400).json({
        success: false,
        message: 'Requested quantity exceeds available stock',
      })
    }

    await pool.query(
      'UPDATE cart SET quantity = $1 WHERE id = $2 AND user_id = $3',
      [quantity, cartItemId, req.user.id]
    )

    res.json({
      success: true,
      message: 'Cart quantity updated',
    })
  } catch (error) {
    console.error('UPDATE CART ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not update cart',
    })
  }
})

// REMOVE ONE CART ITEM
router.delete('/:cartItemId', authenticateToken, async (req, res) => {
  try {
    const cartItemId = Number(req.params.cartItemId)

    if (!Number.isInteger(cartItemId) || cartItemId <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid cart item ID',
      })
    }

    const result = await pool.query(
      'DELETE FROM cart WHERE id = $1 AND user_id = $2 RETURNING id',
      [cartItemId, req.user.id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'Cart item not found',
      })
    }

    res.json({
      success: true,
      message: 'Product removed from cart',
    })
  } catch (error) {
    console.error('REMOVE CART ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not remove product',
    })
  }
})

// CLEAR CUSTOMER CART
router.delete('/', authenticateToken, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM cart WHERE user_id = $1',
      [req.user.id]
    )

    res.json({
      success: true,
      message: 'Cart cleared successfully',
    })
  } catch (error) {
    console.error('CLEAR CART ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not clear cart',
    })
  }
})

module.exports = router
