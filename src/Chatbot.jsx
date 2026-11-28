
import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import './Chatbot.css'

const API_BASE_URL = 'http://localhost:5001/api'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: `WELCOME TO NEW ARRIVAL

Everything You Need.
All in One Place.

Explore quality products, discover great deals and enjoy a better shopping experience.

Need help? Email our support team:`,
      link: {
        text: 'contact.khurram1@gmail.com',
        href: 'mailto:contact.khurram1@gmail.com'
      },
      action: {
        text: 'START SHOPPING',
        href: '/#new-arrivals'
      }
    }
  ])

  const sendMessage = async event => {
    event.preventDefault()

    const userMessage = message.trim()

    if (!userMessage || loading) return

    setMessages(prev => [
      ...prev,
      { role: 'user', text: userMessage }
    ])

    setMessage('')
    setLoading(true)

    try {
      const token = localStorage.getItem('newArrivalToken') || ''

      const response = await fetch(
        `${API_BASE_URL}/chatbot/chat`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            message: userMessage
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(
          data.message || 'Could not get a response.'
        )
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || 'Sorry, I could not understand that.'
        }
      ])

    } catch (error) {
      console.error('Chatbot Error:', error)

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: 'Sorry, the chatbot is temporarily unavailable. Please try again later.'
        }
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="chatbot-container">

      {isOpen && (
        <div className="chatbot-window">

          <div className="chatbot-header">
            <div>
              <strong>New Arrival Support</strong>
              <small>AI Assistant</small>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              <X />
            </button>
          </div>

          <div className="chatbot-messages">

            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${item.role}`}
              >
                <div style={{ whiteSpace: 'pre-line' }}>
                  {item.text}
                </div>

                {item.link && (
                  <div style={{ marginTop: '8px' }}>
                    <a href={item.link.href}>
                      {item.link.text}
                    </a>
                  </div>
                )}

                {item.action && (
                  <div style={{ marginTop: '12px' }}>
                    <a
                      href={item.action.href}
                      className="chatbot-shopping-link"
                    >
                      {item.action.text}
                    </a>
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="chat-message assistant">
                Typing...
              </div>
            )}

          </div>

          <form
            className="chatbot-input"
            onSubmit={sendMessage}
          >
            <input
              type="text"
              placeholder="Ask about products or orders..."
              value={message}
              onChange={event => setMessage(event.target.value)}
              maxLength={1000}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={loading || !message.trim()}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>

        </div>
      )}

      <button
        className="chatbot-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI chatbot"
      >
        {isOpen ? <X /> : <MessageCircle />}
      </button>

    </div>
  )
}

export default Chatbot
