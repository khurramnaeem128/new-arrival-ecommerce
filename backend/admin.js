const { sendEmail } = require('./emailService')
const express = require('express')
const { Pool } = require('pg')

const router = express.Router()

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

const {
  authenticateToken,
  requireAdmin,
} = require('./adminMiddleware')

router.use(authenticateToken, requireAdmin)

// DASHBOARD STATS
router.get('/stats', async (req, res) => {
  try {
    const [users, products, orders, revenue] = await Promise.all([
      pool.query('SELECT COUNT(*) FROM users'),
      pool.query('SELECT COUNT(*) FROM products'),
      pool.query('SELECT COUNT(*) FROM orders'),
      pool.query(
        `SELECT COALESCE(SUM(total), 0) AS revenue
         FROM orders
         WHERE LOWER(status) != 'cancelled'`
      )
    ])

    res.json({
      success: true,
      stats: {
        totalUsers: Number(users.rows[0].count),
        totalProducts: Number(products.rows[0].count),
        totalOrders: Number(orders.rows[0].count),
        totalRevenue: Number(revenue.rows[0].revenue)
      }
    })
  } catch (error) {
    console.error('ADMIN STATS:', error.message)
    res.status(500).json({ message: 'Could not load statistics' })
  }
})

// ALL PRODUCTS
router.get('/products', async (req, res) => {
  try {
    const result = await pool.query(
      'SELECT * FROM products ORDER BY id DESC'
    )

    res.json({ success: true, products: result.rows })
  } catch (error) {
    console.error('ADMIN PRODUCTS:', error.message)
    res.status(500).json({ message: 'Could not load products' })
  }
})


// ADD NEW PRODUCT
router.post('/products', async (req, res) => {
  try {
    const {
      name,
      category,
      price,
      old_price,
      description,
      image,
      stock
    } = req.body

    if (!name?.trim() || !category?.trim()) {
      return res.status(400).json({
        success: false,
        message: 'Product name and category are required'
      })
    }

    const productPrice = Number(price)
    const productOldPrice =
      old_price === '' || old_price === undefined || old_price === null
        ? productPrice
        : Number(old_price)

    const productStock = Number(stock ?? 0)

    if (!Number.isFinite(productPrice) || productPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid product price'
      })
    }

    if (!Number.isFinite(productOldPrice) || productOldPrice < 0) {
      return res.status(400).json({
        success: false,
        message: 'Enter a valid old price'
      })
    }

    if (!Number.isInteger(productStock) || productStock < 0) {
      return res.status(400).json({
        success: false,
        message: 'Stock must be a non-negative whole number'
      })
    }

    const result = await pool.query(
      `INSERT INTO products
       (name, category, price, old_price, description, image, stock)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING *`,
      [
        name.trim(),
        category.trim(),
        productPrice,
        productOldPrice,
        description || '',
        image || '',
        productStock
      ]
    )

    res.status(201).json({
      success: true,
      message: 'Product added successfully',
      product: result.rows[0]
    })
  } catch (error) {
    console.error('ADD PRODUCT ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not add product'
    })
  }
})

// DELETE PRODUCT
router.delete('/products/:id', async (req, res) => {
  try {
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID'
      })
    }

    const result = await pool.query(
      'DELETE FROM products WHERE id = $1 RETURNING *',
      [id]
    )

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      })
    }

    res.json({
      success: true,
      message: 'Product deleted successfully'
    })
  } catch (error) {
    console.error('DELETE PRODUCT ERROR:', error.message)

    if (error.code === '23503') {
      return res.status(409).json({
        success: false,
        message: 'This product is linked to existing orders and cannot be deleted'
      })
    }

    res.status(500).json({
      success: false,
      message: 'Could not delete product'
    })
  }
})


// UPDATE PRODUCT PRICE
router.patch('/products/:id/price', async (req, res) => {
  try {
    const { price } = req.body
    const id = Number(req.params.id)

    if (!Number.isInteger(id) || id < 1 ||
        !Number.isFinite(Number(price)) || Number(price) < 0) {
      return res.status(400).json({ message: 'Invalid product or price' })
    }

    const result = await pool.query(
      `UPDATE products
       SET price = $1
       WHERE id = $2
       RETURNING *`,
      [Number(price), id]
    )

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Product not found' })
    }

    res.json({
      success: true,
      message: 'Price updated',
      product: result.rows[0]
    })
  } catch (error) {
    console.error('UPDATE PRICE:', error.message)
    res.status(500).json({ message: 'Could not update price' })
  }
})


 // ALL ORDERS WITH CUSTOMER AND PRODUCT DETAILS
router.get('/orders', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         o.*,
         u.name AS customer_name,
         u.email AS customer_email,
         COALESCE(
           (
             SELECT json_agg(
               json_build_object(
                 'product_id', oi.product_id,
                 'product_name', p.name,
                 'quantity', oi.quantity,
                 'price', oi.price,
                 'selected_color', oi.selected_color,
                 'selected_size', oi.selected_size
               )
             )
             FROM order_items oi
             LEFT JOIN products p ON p.id = oi.product_id
             WHERE oi.order_id = o.id
           ),
           '[]'::json
         ) AS items
       FROM orders o
       LEFT JOIN users u ON u.id = o.user_id
       ORDER BY o.id DESC`
    )

    res.json({
      success: true,
      orders: result.rows
    })
  } catch (error) {
    console.error('ADMIN ORDERS:', error.message)
    res.status(500).json({
      message: 'Could not load orders'
    })
  }
})


// UPDATE ORDER STATUS
router.patch('/orders/:id/status', async (req, res) => {
  try {
    const { status } = req.body
    const allowedStatuses = [
      'Pending',
      'Processing',
      'Shipped',
      'Delivered',
      'Cancelled'
    ]

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' })
    }

    const result = await pool.query(
      `UPDATE orders
       SET status = $1
       WHERE id = $2
       RETURNING *`,
      [status, req.params.id]
    )

    if (!result.rows.length) {
      return res.status(404).json({ message: 'Order not found' })
    }

    res.json({
      success: true,
      message: 'Order status updated',
      order: result.rows[0]
    })
  } catch (error) {
    console.error('UPDATE ORDER:', error.message)
    res.status(500).json({ message: 'Could not update order' })
  }
})



// ADMIN: VERIFY JAZZCASH PAYMENT
router.patch('/orders/:id/payment', async (req, res) => {
  const client = await pool.connect()

  try {
    const id = Number(req.params.id)
    const { payment_status, payment_admin_note } = req.body

    const allowedStatuses = [
      'Pending Verification',
      'Paid',
      'Rejected'
    ]

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid order ID'
      })
    }

    if (!allowedStatuses.includes(payment_status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid payment status'
      })
    }

    if (
      payment_admin_note !== undefined &&
      typeof payment_admin_note !== 'string'
    ) {
      return res.status(400).json({
        success: false,
        message: 'Invalid admin note'
      })
    }

    await client.query('BEGIN')

    const orderResult = await client.query(
      `SELECT
         o.*,
         COALESCE(NULLIF(o.email, ''), u.email) AS customer_email,
         u.name AS customer_name
       FROM orders o
       LEFT JOIN users u ON u.id = o.user_id
       WHERE o.id = $1
       FOR UPDATE OF o`,
      [id]
    )

    if (!orderResult.rows.length) {
      await client.query('ROLLBACK')
      return res.status(404).json({
        success: false,
        message: 'Order not found'
      })
    }

    const order = orderResult.rows[0]

    if (
      String(order.payment_method).toLowerCase() !== 'jazzcash'
    ) {
      await client.query('ROLLBACK')
      return res.status(400).json({
        success: false,
        message: 'This order is not a JazzCash order'
      })
    }

    if (
      payment_status === 'Paid' &&
      !order.payment_transaction_id
    ) {
      await client.query('ROLLBACK')
      return res.status(400).json({
        success: false,
        message: 'No JazzCash transaction ID has been submitted'
      })
    }

    const shouldSendEmail =
      payment_status === 'Paid' &&
      order.payment_status !== 'Paid'

    const result = await client.query(
      `UPDATE orders
       SET payment_status = $1,
           payment_verified_at = CASE
             WHEN $1 IN ('Paid', 'Rejected')
             THEN CURRENT_TIMESTAMP
             ELSE NULL
           END,
           payment_admin_note = COALESCE($2, payment_admin_note)
       WHERE id = $3
       RETURNING *`,
      [
        payment_status,
        payment_admin_note === undefined
          ? null
          : payment_admin_note.trim(),
        id
      ]
    )

    await client.query('COMMIT')

    // EMAIL CUSTOMER ONLY WHEN PAYMENT IS NEWLY MARKED PAID
    if (shouldSendEmail && order.customer_email) {
      await sendEmail({
        to: order.customer_email,
        subject: 'JazzCash Payment Confirmed - New Arrival',
        text: `
Hello ${order.customer_name || 'Customer'},

Your JazzCash payment has been verified successfully.

Order ID: ${id}
Payment Status: Paid

Thank you for shopping with New Arrival!

Regards,
New Arrival Team
        `
      })
    }

    res.json({
      success: true,
      message: 'Payment status updated successfully',
      order: result.rows[0]
    })
  } catch (error) {
    await client.query('ROLLBACK').catch(() => {})

    console.error('VERIFY PAYMENT ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not update payment status'
    })
  } finally {
    client.release()
  }
})



// ALL CUSTOMERS
router.get('/customers', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT id, name, email, phone, role, created_at
       FROM users
       WHERE role = 'customer'
       ORDER BY id DESC`
    )

    res.json({ success: true, customers: result.rows })
  } catch (error) {
    console.error('ADMIN CUSTOMERS:', error.message)
    res.status(500).json({ message: 'Could not load customers' })
  }
})

module.exports = router
