
require('dotenv').config({
  path: require('path').join(__dirname, '.env')
})

const { Pool } = require('pg')

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  ssl: false,
})

async function checkProducts() {
  try {
    const result = await pool.query(`
      SELECT
        COUNT(*) AS total,
        MIN(id) AS first_id,
        MAX(id) AS last_id
      FROM products
    `)

    console.log('PRODUCT DATABASE CHECK:')
    console.log(result.rows[0])

  } catch (error) {
    console.error('DATABASE ERROR:', error.message)

  } finally {
    await pool.end()
  }
}

checkProducts()
