import { useEffect, useRef, useState } from 'react'
import { Send, ArrowLeft, Phone } from 'lucide-react'
import { supabase } from '../lib/supabase'

function formatDate(value) {
  return new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
}

function formatTime(value) {
  return new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export default function AdminChats({ onWaiting }) {
  const [convs, setConvs] = useState([])
  const [loaded, setLoaded] = useState(false)
  const [selected, setSelected] = useState(null)
  const [thread, setThread] = useState({ id: null, rows: [] })
  const [text, setText] = useState('')
  const [notice, setNotice] = useState('')
  const [tick, setTick] = useState(0) // bump to reload now
  const listRef = useRef(null)

  // The list of chats (reloads every few seconds and when something changes)
  useEffect(() => {
    let off = false
    async function load() {
      const { data, error } = await supabase
        .from('chat_conversations')
        .select('*')
        .order('last_message_at', { ascending: false })
        .limit(100)
      if (off || error || !data) return
      setConvs(data)
      setLoaded(true)
      onWaiting(data.filter((c) => c.status === 'open' && c.last_sender === 'visitor').length)
    }
    load()
    const timer = setInterval(load, 6000)
    return () => {
      off = true
      clearInterval(timer)
    }
  }, [onWaiting, tick])

  // Instant updates (the timers are the backup if this is not switched on)
  useEffect(() => {
    const channel = supabase
      .channel('staff-chats')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'chat_conversations' }, () =>
        setTick((t) => t + 1),
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chat_messages' },
        () => setTick((t) => t + 1),
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [])

  // The messages of the chat that is open
  useEffect(() => {
    if (!selected) return
    let off = false
    async function load() {
      const { data, error } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', selected)
        .order('created_at', { ascending: true })
      if (off || error || !data) return
      setThread({ id: selected, rows: data })
    }
    load()
    const timer = setInterval(load, 4000)
    return () => {
      off = true
      clearInterval(timer)
    }
  }, [selected, tick])

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [thread])

  const current = convs.find((c) => c.id === selected) || null
  const rows = thread.id === selected ? thread.rows : []

  async function reply(e) {
    e.preventDefault()
    const body = text.trim()
    if (!body || !current || current.status !== 'open') return
    const { error } = await supabase
      .from('chat_messages')
      .insert({ conversation_id: current.id, sender: 'staff', body })
    if (error) {
      setNotice('Could not send the reply. Please try again.')
      return
    }
    setNotice('')
    setText('')
    setTick((t) => t + 1)
  }

  async function setStatus(status) {
    if (!current) return
    const { data, error } = await supabase
      .from('chat_conversations')
      .update({ status })
      .eq('id', current.id)
      .select('id')
    if (error || !data || data.length === 0) {
      setNotice('Could not update this chat. Please try again.')
      return
    }
    setNotice('')
    setTick((t) => t + 1)
  }

  return (
    <div className={`chats ${selected ? 'has-selected' : ''}`}>
      <aside className="chat-side">
        <h2>Chats</h2>
        {loaded && convs.length === 0 && <p className="admin-note">No chats yet.</p>}
        <ul>
          {convs.map((c) => {
            const waiting = c.status === 'open' && c.last_sender === 'visitor'
            return (
              <li key={c.id}>
                <button
                  className={`chat-item ${selected === c.id ? 'is-active' : ''} ${c.status === 'closed' ? 'is-closed' : ''}`}
                  onClick={() => {
                    setSelected(c.id)
                    setNotice('')
                  }}
                >
                  <span className="chat-item-top">
                    <strong>{c.visitor_name}</strong>
                    {waiting && <em>Waiting</em>}
                    {c.status === 'closed' && <span className="chat-closed-tag">Closed</span>}
                  </span>
                  <small>
                    {c.topic ? `${c.topic} \u00b7 ` : ''}
                    {formatDate(c.last_message_at)}
                  </small>
                </button>
              </li>
            )
          })}
        </ul>
      </aside>

      <section className="chat-main">
        {!current ? (
          <p className="admin-note">Choose a chat on the left to read it and reply.</p>
        ) : (
          <>
            <header className="chat-main-head">
              <button className="chat-back" onClick={() => setSelected(null)} aria-label="Back to the chat list">
                <ArrowLeft size={20} />
              </button>
              <div>
                <h3>{current.visitor_name}</h3>
                <p>
                  {current.visitor_phone && (
                    <a href={`tel:${current.visitor_phone.replace(/[^\d+]/g, '')}`}>
                      <Phone size={14} /> {current.visitor_phone}
                    </a>
                  )}
                  {current.topic && <span>{current.topic}</span>}
                </p>
              </div>
              {current.status === 'open' ? (
                <button className="btn btn-ghost btn-small" onClick={() => setStatus('closed')}>
                  Close chat
                </button>
              ) : (
                <button className="btn btn-ghost btn-small" onClick={() => setStatus('open')}>
                  Reopen
                </button>
              )}
            </header>

            <div className="chat-list chat-list-staff" ref={listRef}>
              {rows.map((m) => (
                <div key={m.id} className={`bubble ${m.sender === 'staff' ? 'is-visitor' : 'is-staff'}`}>
                  {m.sender === 'visitor' && <span className="bubble-who">{current.visitor_name}</span>}
                  <p>{m.body}</p>
                  <time>{formatTime(m.created_at)}</time>
                </div>
              ))}
            </div>

            {notice && <p className="form-error" role="alert">{notice}</p>}

            {current.status === 'open' ? (
              <form className="chat-input" onSubmit={reply}>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Type your reply"
                  maxLength={2000}
                  aria-label="Type your reply"
                />
                <button type="submit" disabled={!text.trim()} aria-label="Send reply">
                  <Send size={18} />
                </button>
              </form>
            ) : (
              <p className="admin-note">This chat is closed. Press Reopen to reply.</p>
            )}
          </>
        )}
      </section>
    </div>
  )
}
