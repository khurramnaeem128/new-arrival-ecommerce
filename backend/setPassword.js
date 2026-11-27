
const dotenv = require('dotenv')
const bcrypt = require('bcryptjs')
const readline = require('readline')
const { Pool } = require('pg')

dotenv.config()

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
})

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
})

async function main() {
  try {
    const email = 'contact.khurram1@gmail.com'

    const result = await pool.query(
      'SELECT id, name, email, role FROM users WHERE email = $1',
      [email]
    )

    if (result.rows.length === 0) {
      console.log('Account not found!')
      return
    }

    const password = await new Promise((resolve) => {
      rl.question('Enter your new website password: ', resolve)
    })

    if (password.length < 8) {
      console.log('Password must be at least 8 characters.')
      return
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    await pool.query(
      'UPDATE users SET password = $1 WHERE email = $2',
      [hashedPassword, email]
    )

    console.log('Password updated successfully!')
    console.log('Account:', result.rows[0].email)
    console.log('Role:', result.rows[0].role)
  } catch (error) {
    console.error('ERROR:', error.message)
  } finally {
    rl.close()
    await pool.end()
  }
}

main()
