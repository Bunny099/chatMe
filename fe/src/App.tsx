import { useState, useEffect } from 'react'

import './App.css'

function App() {
  const [message,setMessage] = useState("")
  const [socket,setSocket] = useState();
  const [chatData,setChatData] = useState("")

  function sendMessage(e:React.FormEvent){
    e.preventDefault()
    //@ts-ignore
    socket.send(message)
  }

  useEffect(() => {
    const ws = new WebSocket("ws://localhost:8080");
    ws.onmessage = (e) => {
      setChatData(e.data)
     
    }
    //@ts-ignore
    setSocket(ws)

  }, [])

  return (
    <>
      <div>Hello this the broadcaster channel</div>
      <form onSubmit={sendMessage}>
        <input type="text" value={message} onChange={(e)=>setMessage(e.target.value)} placeholder='send message' />
        <button type='submit'>Send</button>
      </form>

      <h1>Messages</h1>
      <p>{chatData}</p>
    </>
  )
}

export default App
