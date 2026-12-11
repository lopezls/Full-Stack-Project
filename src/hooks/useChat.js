import { useState, useEffect } from 'react'
import { useSocket } from '../contexts/SocketIOContext.jsx'

export function useChat() {
  const { socket } = useSocket()
  const [messages, setMessages] = useState([])

  useEffect(() => {
    if (!socket) return
    const receiveMessage = (message) => {
      setMessages((messages) => [...messages, message])
    }
    socket.on('chat.message', receiveMessage)
    return () => socket.off('chat.message', receiveMessage)
  }, [socket])

  function sendMessage(message) {
    if (socket) socket.emit('chat.message', message)
  }

  return { messages, sendMessage }
}
