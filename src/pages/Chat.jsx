import { Header } from '../components/Header.jsx'
import { Status } from '../components/Status.jsx'
import { ChatRoom } from '../components/ChatRoom.jsx'
import { useSocket } from '../contexts/SocketIOContext.jsx'

export function Chat() {
  const { status } = useSocket()
  return (
    <div style={{ padding: 8 }}>
      <Header />
      <br />
      <hr />
      <h1>Chat</h1>
      <Status />
      <br />
      <hr />
      <br />
      {status === 'waiting' && <div>Log in to join the chat.</div>}
      {status === 'connected' && <ChatRoom />}
    </div>
  )
}
