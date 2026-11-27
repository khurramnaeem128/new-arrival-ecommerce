
const express = require('express')
const jwt = require('jsonwebtoken')
const { Pool } = require('pg')
const { sendEmail } = require('./emailService')

const router = express.Router()

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// AUTHENTICATION
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers.authorization
  const token = authHeader && authHeader.split(' ')[1]

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Please login first',
    })
  }

  jwt.verify(token, process.env.JWT_SECRET, (error, user) => {
    if (error) {
      return res.status(403).json({
        success: false,
        message: 'Invalid or expired token',
      })
    }

    req.user = user
    next()
  })
}

// PLACE ORDER
router.post('/checkout', authenticateToken, async (req, res) => {
  const {
    full_name,
    email,
    phone,
    address,
    payment_method,
    payment_transaction_id
  } = req.body

  if (!full_name || !email || !phone || !address || !payment_method) {
    return res.status(400).json({
      success: false,
      message: 'Please fill all checkout fields',
    })
  }

  const isJazzCash =
    String(payment_method).trim().toLowerCase() === 'jazzcash'

  if (
    isJazzCash &&
    (
      typeof payment_transaction_id !== 'string' ||
      !payment_transaction_id.trim() ||
      payment_transaction_id.trim().length > 100
    )
  ) {
    return res.status(400).json({
      success: false,
      message: 'JazzCash transaction ID is required'
    })
  }

  const userId = req.user.id
  const client = await pool.connect()

  try {
    await client.query('BEGIN')

    const cartResult = await client.query(
      `SELECT
         c.id AS cart_id,
         c.product_id,
         c.quantity,
         c.selected_color,
         c.selected_size,
         p.name,
         p.category,
         p.price,
         p.stock
       FROM cart c
       JOIN products p ON p.id = c.product_id
       WHERE c.user_id = $1
       FOR UPDATE OF c, p`,
      [userId]
    )

    const items = cartResult.rows

    if (items.length === 0) {
      await client.query('ROLLBACK')

      return res.status(400).json({
        success: false,
        message: 'Your cart is empty',
      })
    }

    let subtotal = 0

    for (const item of items) {
      if (
        !Number.isInteger(Number(item.quantity)) ||
        Number(item.quantity) <= 0 ||
        Number(item.stock) < Number(item.quantity)
      ) {
        await client.query('ROLLBACK')

        return res.status(400).json({
          success: false,
          message: `Insufficient stock for ${item.name}`
        })
      }

      if (
        typeof item.selected_color !== 'string' ||
        !item.selected_color.trim()
      ) {
        await client.query('ROLLBACK')

        return res.status(400).json({
          success: false,
          message: `Please select a colour for ${item.name}`
        })
      }

      const category = String(item.category).toLowerCase()

      if (
        ['shoes', 'clothing'].includes(category) &&
        (
          typeof item.selected_size !== 'string' ||
          !item.selected_size.trim()
        )
      ) {
        await client.query('ROLLBACK')

        return res.status(400).json({
          success: false,
          message: `Please select a size for ${item.name}`
        })
      }

      subtotal += Number(item.price) * Number(item.quantity)
    }

    const deliveryFee = 200
    const total = subtotal + deliveryFee

    // CREATE ORDER
    const orderResult = await client.query(
      `INSERT INTO orders
       (user_id, full_name, email, phone, address, total,
        delivery_fee, payment_method, status,
        payment_transaction_id, payment_status)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
       RETURNING *`,
      [
        userId,
        full_name,
        email,
        phone,
        address,
        total,
        deliveryFee,
        payment_method,
        'Pending',
        isJazzCash ? payment_transaction_id.trim() : null,
        isJazzCash ? 'Pending Verification' : 'Not Required'
      ]
    )

    const order = orderResult.rows[0]

    // SAVE ORDER ITEMS AND DECREASE STOCK
    for (const item of items) {
      await client.query(
        `INSERT INTO order_items
         (order_id, product_id, quantity, price,
          selected_color, selected_size)
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          order.id,
          item.product_id,
          item.quantity,
          item.price,
          item.selected_color,
          item.selected_size,
        ]
      )

      await client.query(
        `UPDATE products
         SET stock = stock - $1
         WHERE id = $2`,
        [item.quantity, item.product_id]
      )
    }

    // CLEAR CUSTOMER CART
    await client.query(
      'DELETE FROM cart WHERE user_id = $1',
      [userId]
    )

    // SAVE ORDER FIRST
    await client.query('COMMIT')

    console.log('ORDER CREATED:', order.id)

    // PREPARE ORDER ITEMS FOR EMAIL
    const orderItemsText = items.map((item) => {
      return `${item.name} | Quantity: ${item.quantity} | Price: Rs. ${item.price} | Color: ${item.selected_color} | Size: ${item.selected_size || 'N/A'}`
    }).join('\n')

    // CUSTOMER ORDER CONFIRMATION EMAIL
    const customerEmailSent = await sendEmail({
      to: order.email,
      subject: `New Arrival - Order Confirmation #${order.id}`,
      text: `
Hello ${order.full_name},

Thank you for shopping with New Arrival!

Your order has been placed successfully.

Order ID: ${order.id}

Order Items:
${orderItemsText}

Subtotal: Rs. ${subtotal}
Delivery Fee: Rs. ${deliveryFee}
Total: Rs. ${total}

Payment Method: ${order.payment_method}

Payment Status: ${order.payment_status}

${isJazzCash
  ? `JazzCash Transaction ID: ${order.payment_transaction_id}

Your payment is pending admin verification. We will notify you when it is verified.`
  : 'Your order is awaiting processing.'}

Thank you,
New Arrival
      `
    })

    console.log(
      'CUSTOMER ORDER EMAIL:',
      customerEmailSent ? 'SENT' : 'FAILED'
    )

    // ADMIN ORDER NOTIFICATION EMAIL
    let adminEmailSent = false

    const adminEmail = process.env.ADMIN_EMAIL

    if (adminEmail) {
      adminEmailSent = await sendEmail({
        to: adminEmail,
        subject: `New Order Received - #${order.id}`,
        text: `
A new order has been placed on New Arrival.

Order ID: ${order.id}

Customer Name: ${order.full_name}
Customer Email: ${order.email}
Phone: ${order.phone}
Address: ${order.address}

Order Items:
${orderItemsText}

Subtotal: Rs. ${subtotal}
Delivery Fee: Rs. ${deliveryFee}
Total: Rs. ${total}

Payment Method: ${order.payment_method}
Payment Status: ${order.payment_status}

JazzCash Transaction ID:
${order.payment_transaction_id || 'Not applicable'}

Please check the Admin Dashboard.

New Arrival
        `
      })

      console.log(
        'ADMIN ORDER EMAIL:',
        adminEmailSent ? 'SENT' : 'FAILED'
      )
    } else {
      console.warn('ADMIN_EMAIL is not configured.')
    }

    // SEND RESPONSE
    res.status(201).json({
      success: true,
      message: 'Order placed successfully!',
      order,
      emailStatus: {
        customer: customerEmailSent,
        admin: adminEmailSent
      }
    })

  } catch (error) {
    await client.query('ROLLBACK')

    console.error('CHECKOUT ERROR DETAILS:', error)

    res.status(500).json({
      success: false,
      message: error.message || 'Checkout failed',
    })
  } finally {
    client.release()
  }
})

// GET LOGGED-IN USER ORDERS
router.get('/', authenticateToken, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
         o.*,
         COALESCE(
           json_agg(
             json_build_object(
               'product_id', oi.product_id,
               'product_name', p.name,
               'quantity', oi.quantity,
               'price', oi.price,
               'selected_color', oi.selected_color,
               'selected_size', oi.selected_size
             )
           ) FILTER (WHERE oi.id IS NOT NULL),
           '[]'
         ) AS items
       FROM orders o
       LEFT JOIN order_items oi ON oi.order_id = o.id
       LEFT JOIN products p ON p.id = oi.product_id
       WHERE o.user_id = $1
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [req.user.id]
    )

    res.json({
      success: true,
      orders: result.rows,
    })
  } catch (error) {
    console.error('ORDERS ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not fetch orders',
    })
  }
})

module.exports = router
