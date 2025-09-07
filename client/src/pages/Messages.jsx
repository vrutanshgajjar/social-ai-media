import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { createConversation, getConversations, getMessages, sendMessage } from '../api/chat';

const socket = io(import.meta.env.VITE_SOCKET_URL, { autoConnect: true });

export default function Messages(){
  const [convos, setConvos] = useState([]);
  const [active, setActive] = useState(null);
  const [msgs, setMsgs] = useState([]);
  const [text, setText] = useState('');
  const bottomRef = useRef(null);

  useEffect(()=>{ (async()=> setConvos(await getConversations()))(); }, []);

  useEffect(()=> {
    if (!active) return;
    (async()=>{
      setMsgs(await getMessages(active._id));
      socket.emit('conversation:join', active._id);
    })();
  }, [active]);

  useEffect(()=> {
    const handler = (msg) => {
      if (msg.conversation === active?._id) setMsgs(prev => [...prev, msg]);
    };
    socket.on('message:new', handler);
    return () => socket.off('message:new', handler);
  }, [active]);

  useEffect(()=> { bottomRef.current?.scrollIntoView({ behavior:'smooth' }); }, [msgs]);

  const send = async (e) => {
    e.preventDefault();
    if (!text.trim() || !active) return;
    const m = await sendMessage(active._id, text.trim());
    setMsgs(prev => [...prev, m]);
    setText('');
  };

  const startDM = async () => {
    const id = prompt('Enter user id to DM (demo API expects ObjectId):');
    if (!id) return;
    const convo = await createConversation([id]);
    setConvos(prev => [convo, ...prev]);
  };

  return (
    <div className="messages">
      <aside className="convos">
        <button className="btn" onClick={startDM}>New chat</button>
        {convos.map(c => (
          <div key={c._id} className={`convo ${active?._id===c._id?'active':''}`} onClick={()=>setActive(c)}>
            {c.participants.map(p=>p.username).join(', ')}
          </div>
        ))}
      </aside>
      <section className="thread">
        {active ? (
          <>
            <div className="thread-head">{active.participants.map(p=>p.username).join(', ')}</div>
            <div className="thread-body">
              {msgs.map(m => (
                <div key={m._id} className="bubble">
                  <div className="meta">@{m.sender.username} • {new Date(m.createdAt).toLocaleTimeString()}</div>
                  <div>{m.text}</div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
            <form className="thread-input" onSubmit={send}>
              <input value={text} onChange={e=>setText(e.target.value)} placeholder="Type a message..." />
              <button className="btn">Send</button>
            </form>
          </>
        ) : <div className="blank">Select a conversation</div>}
      </section>
    </div>
  );
}
