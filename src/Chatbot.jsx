import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'
import './Chatbot.css'

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Hello! Welcome to New Arrival. 😊 How can I help you today?'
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
        `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/chatbot/chat`,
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
        throw new Error(data.message || 'Could not get a response.')
      }

      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || 'Sorry, I could not understand that.'
        }
      ])
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          text: error.message || 'Something went wrong. Please try again.'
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

            <button onClick={() => setIsOpen(false)}>
              <X />
            </button>
          </div>

          <div className="chatbot-messages">
            {messages.map((item, index) => (
              <div
                key={index}
                className={`chat-message ${item.role}`}
              >
                {item.text}
              </div>
            ))}

            {loading && (
              <div className="chat-message assistant">
                Typing...
              </div>
            )}
          </div>

          <form className="chatbot-input" onSubmit={sendMessage}>
            <input
              type="text"
              placeholder="Ask about products or orders..."
              value={message}
              onChange={event => setMessage(event.target.value)}
              maxLength={1000}
              disabled={loading}
            />

            <button type="submit" disabled={loading || !message.trim()}>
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