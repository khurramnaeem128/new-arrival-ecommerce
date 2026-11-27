
const express = require('express')
const jwt = require('jsonwebtoken')
const { Pool } = require('pg')
const { GoogleGenAI } = require('@google/genai')

const router = express.Router()

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

const getCustomer = (req) => {
  const authHeader = req.headers.authorization
  const token = authHeader?.startsWith('Bearer ')
    ? authHeader.split(' ')[1]
    : null

  if (!token) return null

  return jwt.verify(token, process.env.JWT_SECRET)
}

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body

    if (
      typeof message !== 'string' ||
      !message.trim() ||
      message.trim().length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: 'Please enter a valid message (maximum 1000 characters).'
      })
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: 'Chatbot is not configured yet.'
      })
    }

    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY
    })

    // LOAD REAL PRODUCTS FROM DATABASE
    const productsResult = await pool.query(
      `SELECT id, name, category, price, old_price,
              description, stock
       FROM products
       ORDER BY id ASC
       LIMIT 60`
    )

    const productContext = productsResult.rows

    // CHECK WHETHER CUSTOMER IS ASKING ABOUT AN ORDER
    const orderQuestion =
      /\border\b|\borders\b|\btracking\b|\btrack\b|\bdelivery status\b|\bwhere is my\b|\bmy parcel\b|\bmera order\b|\bmeri order\b/i
        .test(message)

    let orderContext = 'No order information requested.'

    if (orderQuestion) {
      let customer = null

      try {
        customer = getCustomer(req)
      } catch {
        return res.status(403).json({
          success: false,
          message: 'Your login session is invalid. Please log in again.'
        })
      }

      if (!customer) {
        orderContext =
          'Customer is not logged in. Ask them to log in to check their order status.'
      } else {
        const orderNumber = message.match(/#?\b(\d{1,10})\b/)

        let ordersResult

        if (orderNumber) {
          ordersResult = await pool.query(
            `SELECT
               o.id,
               o.status,
               o.payment_method,
               o.payment_status,
               o.total,
               o.created_at,
               COALESCE(
                 json_agg(
                   json_build_object(
                     'product_name', p.name,
                     'quantity', oi.quantity
                   )
                 ) FILTER (WHERE oi.id IS NOT NULL),
                 '[]'
               ) AS items
             FROM orders o
             LEFT JOIN order_items oi ON oi.order_id = o.id
             LEFT JOIN products p ON p.id = oi.product_id
             WHERE o.id = $1 AND o.user_id = $2
             GROUP BY o.id`,
            [Number(orderNumber[1]), customer.id]
          )
        } else {
          ordersResult = await pool.query(
            `SELECT
               o.id,
               o.status,
               o.payment_method,
               o.payment_status,
               o.total,
               o.created_at,
               COALESCE(
                 json_agg(
                   json_build_object(
                     'product_name', p.name,
                     'quantity', oi.quantity
                   )
                 ) FILTER (WHERE oi.id IS NOT NULL),
                 '[]'
               ) AS items
             FROM orders o
             LEFT JOIN order_items oi ON oi.order_id = o.id
             LEFT JOIN products p ON p.id = oi.product_id
             WHERE o.user_id = $1
             GROUP BY o.id
             ORDER BY o.created_at DESC
             LIMIT 5`,
            [customer.id]
          )
        }

        orderContext = ordersResult.rows.length
          ? JSON.stringify(ordersResult.rows)
          : 'No matching orders were found in this customer account.'
      }
    }

    const prompt = `
You are the friendly AI customer support assistant for New Arrival,
an online shopping store in Pakistan.

RESPONSIBILITIES:
- Answer questions about products, prices, categories and stock.
- Explain delivery and payment information.
- Help customers understand their order status.
- Keep answers short, friendly and clear.
- Understand English and Roman Urdu.

IMPORTANT RULES:
- Use only the supplied database information for product facts.
- Never invent products, prices, stock or order information.
- Never reveal another customer's information.
- Only use the supplied order information for order questions.
- If the customer is not logged in, ask them to log in.
- Never claim an order is shipped or delivered unless the database says so.
- Never claim you have placed, cancelled or changed an order.
- Current checkout delivery fee is Rs. 200.
- Do not promise free delivery unless confirmed by the store.

PRODUCT INFORMATION:
${JSON.stringify(productContext)}

CUSTOMER ORDER INFORMATION:
${orderContext}
`

    const response = await ai.models.generateContent({
      model: process.env.GEMINI_MODEL || 'gemini-2.5-flash',
      contents: prompt + '\n\nCustomer message: ' + message.trim()
    })

    res.json({
      success: true,
      reply: response.text ||
        'Sorry, I could not prepare a response. Please try again.'
    })

  } catch (error) {
    console.error('CHATBOT ERROR:', error.message)

    res.status(500).json({
      success: false,
      message: 'Sorry, the chatbot is temporarily unavailable.'
    })
  }
})

module.exports = router
