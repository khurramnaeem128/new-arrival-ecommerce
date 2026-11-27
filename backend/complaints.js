
const express = require('express')
const { Pool } = require('pg')
const {
  authenticateToken,
  requireAdmin
} = require('./adminMiddleware')
const { sendEmail } = require('./emailService')

const router = express.Router()

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

// CUSTOMER AUTHENTICATION
router.use(authenticateToken)

// SUBMIT CUSTOMER COMPLAINT
router.post('/', async (req, res) => {
  try {
    const { order_id, subject, message } = req.body

    if (
      !subject?.trim() ||
      !message?.trim() ||
      subject.trim().length > 200
    ) {
      return res.status(400).json({
        success: false,
        message: 'Valid subject and message are required'
      })
    }

    const userResult = await pool.query(
      'SELECT name, email FROM users WHERE id = $1',
      [req.user.id]
    )

    if (!userResult.rows.length) {
      return res.status(404).json({
        success: false,
        message: 'Customer not found'
      })
    }

    const user = userResult.rows[0]

    if (order_id !== undefined && order_id !== null && order_id !== '') {
      const orderResult = await pool.query(
        'SELECT id FROM orders WHERE id = $1 AND user_id = $2',
        [Number(order_id), req.user.id]
      )

      if (!orderResult.rows.length) {
        return res.status(400).json({
          success: false,
          message: 'Invalid order ID'
        })
      }
    }

    const result = await pool.query(
      `INSERT INTO complaints
       (user_id, order_id, customer_name, customer_email, subject, message)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        req.user.id,
        order_id ? Number(order_id) : null,
        user.name,
        user.email,
        subject.trim(),
        message.trim()
      ]
    )

    const complaint = result.rows[0]
    const adminEmail = process.env.ADMIN_EMAIL

    // SEND EMAIL TO CUSTOMER
    await sendEmail({
      to: user.email,
      subject: 'Your complaint has been received - New Arrival',
      text: `
Hello ${user.name},

We have received your complaint.

Complaint ID: ${complaint.id}
Subject: ${subject.trim()}

Your message:
${message.trim()}

Our team will review your complaint and get back to you.

Thank you,
New Arrival
      `
    })

    // SEND EMAIL TO ADMIN
    if (adminEmail) {
      await sendEmail({
        to: adminEmail,
        subject: `New Customer Complaint - ${complaint.id}`,
        text: `
A new customer complaint has been submitted.

Complaint ID: ${complaint.id}
Customer Name: ${user.name}
Customer Email: ${user.email}
Order ID: ${order_id || 'Not provided'}

Subject:
${subject.trim()}

Message:
${message.trim()}
        `
      })
    } else {
      console.warn('ADMIN_EMAIL is not configured.')
    }

    res.status(201).json({
      success: true,
      message: 'Complaint submitted successfully',
      complaint
    })
  } catch (error) {
    console.error('SUBMIT COMPLAINT:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not submit complaint'
    })
  }
})

// CUSTOMER: GET OWN COMPLAINTS
router.get('/my', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM complaints
       WHERE user_id = $1
       ORDER BY created_at DESC`,
      [req.user.id]
    )

    res.json({
      success: true,
      complaints: result.rows
    })
  } catch (error) {
    console.error('MY COMPLAINTS:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not load complaints'
    })
  }
})

// ADMIN: GET ALL COMPLAINTS
router.get('/admin', requireAdmin, async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT *
       FROM complaints
       ORDER BY created_at DESC`
    )

    res.json({
      success: true,
      complaints: result.rows
    })
  } catch (error) {
    console.error('ADMIN COMPLAINTS:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not load complaints'
    })
  }
})

// ADMIN: REPLY AND UPDATE COMPLAINT STATUS
router.patch('/admin/:id', requireAdmin, async (req, res) => {
  try {
    const id = Number(req.params.id)
    const { status, admin_reply } = req.body

    const allowedStatuses = [
      'Pending',
      'In Progress',
      'Resolved'
    ]

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint ID'
      })
    }

    if (status && !allowedStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid complaint status'
      })
    }

    if (admin_reply !== undefined && typeof admin_reply !== 'string') {
      return res.status(400).json({
        success: false,
        message: 'Invalid admin reply'
      })
    }

    const result = await pool.query(
      `UPDATE complaints
       SET status = COALESCE($1, status),
           admin_reply = COALESCE($2, admin_reply),
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $3
       RETURNING *`,
      [
        status || null,
        admin_reply === undefined ? null : admin_reply.trim(),
        id
      ]
    )

    if (!result.rows.length) {
      return res.status(404).json({
        success: false,
        message: 'Complaint not found'
      })
    }

    res.json({
      success: true,
      message: 'Complaint updated successfully',
      complaint: result.rows[0]
    })
  } catch (error) {
    console.error('UPDATE COMPLAINT:', error.message)

    res.status(500).json({
      success: false,
      message: 'Could not update complaint'
    })
  }
})

module.exports = router
