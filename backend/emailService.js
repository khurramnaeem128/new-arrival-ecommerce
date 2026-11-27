
const nodemailer = require('nodemailer')

// CHECK SMTP CONFIGURATION
const isEmailConfigured = () => {
  return Boolean(
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  )
}

// CREATE EMAIL TRANSPORTER
const transporter = isEmailConfigured()
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 465,
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    })
  : null

// SEND EMAIL FUNCTION
const sendEmail = async ({ to, subject, text, html }) => {
  try {
    if (!transporter) {
      console.error('EMAIL ERROR: SMTP settings are missing.')
      return false
    }

    if (!to) {
      console.error('EMAIL ERROR: Recipient email is missing.')
      return false
    }

    console.log('Sending email to:', to)

    const info = await transporter.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject,
      text,
      html,
    })

    console.log('EMAIL SENT SUCCESSFULLY!')
    console.log('Recipient:', to)
    console.log('Message ID:', info.messageId)

    return true

  } catch (error) {
    console.error('EMAIL SENDING FAILED!')
    console.error('Recipient:', to)
    console.error('Error:', error.message)

    return false
  }
}

// VERIFY SMTP CONNECTION
const verifyEmailConnection = async () => {
  try {
    if (!transporter) {
      console.error('SMTP is not configured.')
      return false
    }

    await transporter.verify()
    console.log('SMTP CONNECTION SUCCESSFUL!')
    return true

  } catch (error) {
    console.error('SMTP CONNECTION FAILED:', error.message)
    return false
  }
}

module.exports = {
  sendEmail,
  verifyEmailConnection,
}
