import { useState } from 'react'
import axios from 'axios';
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";


function App() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSend = async () => {
    if (input.trim() === '') return

    const userMessage = { id: Date.now(), text: input, sender: 'user' }
    setMessages(prev => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const API_URL = window.location.hostname === "localhost"
        ? "http://localhost:3001"
        : "https://chart-app-server.onrender.com";

      const response = await axios.post(`${API_URL}/ask`, {
        question: input
      });
      const botMessage = {
        id: Date.now() + 1,
        text: response.data.response,
        sender: "bot"
      };

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error(error);

      const errorMessage = {
        id: Date.now() + 2,
        text: "Something went wrong",
        sender: "bot"
      };

      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }

  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div className='flex flex-col h-screen bg-gradient-to-b from-white to-gray-50'>
      <div className='border-b border-gray-200 bg-white'>
        <div className='max-w-2xl mx-auto px-4 py-4'>
          <h1 className='text-2xl font-bold text-gray-900'>Chat Assistant</h1>
          <p className='text-sm text-gray-500'>Ask me anything</p>
        </div>
      </div>

      <div className='flex-1 overflow-y-auto'>
        <div className='max-w-2xl mx-auto px-4 py-8 space-y-6'>
          {messages.length === 0 && (
            <div className='flex flex-col items-center justify-center h-full text-center py-20'>
              {/* <div className='text-5xl mb-4'>💬</div> */}
              <h2 className='text-2xl font-semibold text-gray-900 mb-2'>Welcome!</h2>
              <p className='text-gray-500 max-w-sm'>Start a conversation by asking anything below.</p>
            </div>
          )}

          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-lg ${message.sender === 'user'
                  ? 'bg-blue-600 text-white rounded-br-none'
                  : 'bg-gray-200 text-gray-900 rounded-bl-none'
                  }`}
              >
                {message.sender === "bot" ? (
                  <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                  >
                    {message.text}
                  </ReactMarkdown>
                ) : (
                  <p className="text-sm">{message.text}</p>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className='flex justify-start'>
              <div className='bg-gray-200 text-gray-900 px-4 py-3 rounded-lg rounded-bl-none'>
                <div className='flex space-x-2'>
                  <div className='w-2 h-2 bg-gray-500 rounded-full animate-bounce'></div>
                  <div className='w-2 h-2 bg-gray-500 rounded-full animate-bounce' style={{ animationDelay: '0.2s' }}></div>
                  <div className='w-2 h-2 bg-gray-500 rounded-full animate-bounce' style={{ animationDelay: '0.4s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className='border-t border-gray-200 bg-white'>
        <div className='max-w-2xl mx-auto px-4 py-4'>
          <div className='flex gap-3 items-end'>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder='Ask anything...'
              className='flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none'
              rows='2'
            />
            <button
              onClick={handleSend}
              disabled={isLoading || input.trim() === ''}
              className='bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-4 py-3 rounded-lg transition-colors duration-200 flex items-center justify-center font-semibold'
            >
              ➤
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
