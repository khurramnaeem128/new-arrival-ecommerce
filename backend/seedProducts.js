
require('dotenv').config()

const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

async function seedProducts() {
  try {
    // Import the existing frontend product data
    const { default: products } = await import('../src/product.js')

    for (const product of products) {
      await pool.query(
        `INSERT INTO products
          (id, name, category, price, old_price, description, image, stock)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (id) DO UPDATE SET
           name = EXCLUDED.name,
           category = EXCLUDED.category,
           price = EXCLUDED.price,
           old_price = EXCLUDED.old_price,
           description = EXCLUDED.description,
           image = EXCLUDED.image,
           stock = EXCLUDED.stock`,
        [
          product.id,
          product.name,
          product.category,
          product.price,
          product.oldPrice,
          product.description,
          product.image,
          product.stock,
        ]
      )
    }

    const sequence = await pool.query(
      `SELECT pg_get_serial_sequence('products', 'id') AS sequence`
    )

    if (sequence.rows[0].sequence) {
      await pool.query(
        `SELECT setval(
          $1::regclass,
          COALESCE((SELECT MAX(id) FROM products), 1),
          EXISTS(SELECT 1 FROM products)
        )`,
        [sequence.rows[0].sequence]
      )
    }

    console.log(`Successfully inserted/updated ${products.length} products!`)
  } catch (error) {
    console.error('PRODUCT SEED ERROR:', error.message)
  } finally {
    await pool.end()
  }
}

seedProducts()
