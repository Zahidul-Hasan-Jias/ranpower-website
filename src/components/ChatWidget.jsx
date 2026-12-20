import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { MessageCircle, X, Send, Phone, Mail } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { company, quoteOptions } from '../data/company'

const STORE_KEY = 'ranpower_chat_id'

function readStoredId() {
  try {
    return localStorage.getItem(STORE_KEY)
  } catch {
    return null // private browsing: no saved chat
  }
}

function saveStoredId(id) {
  try {
    if (id) localStorage.setItem(STORE_KEY, id)
    else localStorage.removeItem(STORE_KEY)
  } catch {
    // private browsing: nothing to save
  }
}

const clean = (v) => (v && String(v).trim() ? String(v).trim() : null)

function formatTime(value) {
  return new Date(value).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
}

export default function ChatWidget() {
  const { pathname } = useLocation()
  const [open, setOpen] = useState(false)
  const [conv, setConv] = useState(null) // the current chat, or null
  const [messages, setMessages] = useState([])
  const [seen, setSeen] = useState(0) // staff messages already read
  const [phase, setPhase] = useState('idle') // idle | starting
  const [error, setError] = useState('')
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [tick, setTick] = useState(0) // bump to reload messages now
  const listRef = useRef(null)
  const convId = conv ? conv.id : null

  // Bring back the visitor's chat after a page refresh
  useEffect(() => {
    if (!supabase) return
    const id = readStoredId()
    if (!id) return
    let off = false
    async function restore() {
      const { data: s } = await supabase.auth.getSession()
      if (off) return
      if (!s.session) {
        saveStoredId(null)
        return
      }
      const { data, error: err } = await supabase
        .from('chat_conversations')
        .select('*')
        .eq('id', id)
        .maybeSingle()
      if (off) return
      if (err || !data || data.status !== 'open') {
        saveStoredId(null)
        return
      }
      setConv(data)
    }
    restore()
    return () => {
      off = true
    }
  }, [])

  // Keep messages fresh: reload every few seconds, and when the server tells us
  useEffect(() => {
    if (!supabase || !convId) return
    let off = false
    async function load() {
      const { data, error: err } = await supabase
        .from('chat_messages')
        .select('*')
        .eq('conversation_id', convId)
        .order('created_at', { ascending: true })
      const { data: c } = await supabase
        .from('chat_conversations')
        .select('status')
        .eq('id', convId)
        .maybeSingle()
      if (off) return
      if (!err && data) setMessages(data)
      if (c && c.status === 'closed') {
        setConv((prev) => (prev && prev.status !== 'closed' ? { ...prev, status: 'closed' } : prev))
      }
    }
    load()
    const timer = setInterval(load, open ? 4000 : 10000)
    return () => {
      off = true
      clearInterval(timer)
    }
  }, [convId, open, tick])

  // Instant updates when the team replies (the timer above is the backup)
  useEffect(() => {
    if (!supabase || !convId) return
    const channel = supabase
      .channel(`visitor-chat-${convId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'chat_messages',
          filter: `conversation_id=eq.${convId}`,
        },
        () => setTick((t) => t + 1),
      )
      .subscribe()
    return () => {
      supabase.removeChannel(channel)
    }
  }, [convId])

  // Scroll to the newest message
  useEffect(() => {
    if (open && listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, open, conv])

  const staffCount = messages.filter((m) => m.sender === 'staff').length
  const unread = open ? 0 : Math.max(0, staffCount - seen)

  function closePanel() {
    setSeen(staffCount)
    setOpen(false)
  }

  async function startChat(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    setPhase('starting')
    setError('')
    try {
      const { data: s } = await supabase.auth.getSession()
      if (!s.session) {
        const { error: authError } = await supabase.auth.signInAnonymously()
        if (authError) throw authError
      }
      const { data: created, error: convError } = await supabase
        .from('chat_conversations')
        .insert({
          visitor_name: String(d.name).trim(),
          visitor_phone: clean(d.phone),
          topic: clean(d.topic),
        })
        .select()
        .single()
      if (convError) throw convError
      const { error: msgError } = await supabase.from('chat_messages').insert({
        conversation_id: created.id,
        sender: 'visitor',
        body: String(d.message).trim(),
      })
      if (msgError) throw msgError
      saveStoredId(created.id)
      setConv(created)
      setMessages([])
      setSeen(0)
      setPhase('idle')
    } catch {
      setPhase('idle')
      setError(`We could not start the chat just now. Please call ${company.phones[0].display} or send a quote request.`)
    }
  }

  async function send(e) {
    e.preventDefault()
    const body = text.trim()
    if (!body || sending || !conv || conv.status !== 'open') return
    setSending(true)
    const { error: err } = await supabase
      .from('chat_messages')
      .insert({ conversation_id: conv.id, sender: 'visitor', body })
    setSending(false)
    if (err) {
      setError('Your message was not sent. Please try again.')
      return
    }
    setError('')
    setText('')
    setTick((t) => t + 1)
  }

  function newChat() {
    saveStoredId(null)
    setConv(null)
    setMessages([])
    setSeen(0)
    setError('')
  }

  // The chat bubble is for visitors, so it is hidden on the staff page
  if (pathname.startsWith('/admin')) return null

  let body
  if (!supabase) {
    body = (
      <div className="chat-plain">
        <p>Live chat is not available right now. You can reach us here:</p>
        <a href={`tel:${company.phones[0].tel}`}><Phone size={16} /> {company.phones[0].display}</a>
        <a href={`mailto:${company.email}`}><Mail size={16} /> {company.email}</a>
      </div>
    )
  } else if (!conv) {
    body = (
      <form className="chat-start" onSubmit={startChat}>
        <p className="chat-intro">
          Ask our technical or sales team a question. Leave your details and your first
          message, and we will reply here. For urgent help call{' '}
          <a href={`tel:${company.phones[0].tel}`}>{company.phones[0].display}</a>.
        </p>
        <label>
          Your name
          <input name="name" required maxLength={100} autoComplete="name" />
        </label>
        <label>
          Phone (optional)
          <input name="phone" type="tel" maxLength={50} autoComplete="tel" />
        </label>
        <label>
          What do you need help with?
          <select name="topic" defaultValue="">
            <option value="">Choose one (optional)</option>
            {quoteOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </label>
        <label>
          Your message
          <textarea name="message" rows="2" required maxLength={2000} />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={phase === 'starting'}>
          {phase === 'starting' ? 'Starting...' : 'Start chat'}
        </button>
      </form>
    )
  } else {
    body = (
      <>
        <div className="chat-list" ref={listRef} aria-live="polite">
          <p className="chat-note">
            Chat started. Our team will reply here. Please keep this window open or come back
            to this page to see the reply.
          </p>
          {messages.map((m) => (
            <div key={m.id} className={`bubble ${m.sender === 'staff' ? 'is-staff' : 'is-visitor'}`}>
              {m.sender === 'staff' && <span className="bubble-who">RANPOWER team</span>}
              <p>{m.body}</p>
              <time>{formatTime(m.created_at)}</time>
            </div>
          ))}
        </div>
        {conv.status === 'open' ? (
          <form className="chat-input" onSubmit={send}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your message"
              maxLength={2000}
              aria-label="Type your message"
            />
            <button type="submit" disabled={sending || !text.trim()} aria-label="Send message">
              <Send size={18} />
            </button>
          </form>
        ) : (
          <div className="chat-closed">
            <p>This chat was closed by our team.</p>
            <button type="button" className="btn btn-primary btn-small" onClick={newChat}>
              Start a new chat
            </button>
          </div>
        )}
        {error && <p className="form-error chat-error" role="alert">{error}</p>}
      </>
    )
  }

  return (
    <div className="chat">
      {open && (
        <section className="chat-panel" role="dialog" aria-label="Live chat with RANPOWER">
          <header className="chat-head">
            <div>
              <strong>Chat with RANPOWER</strong>
              <span>Technical and sales team</span>
            </div>
            <button onClick={closePanel} aria-label="Close chat">
              <X size={20} />
            </button>
          </header>
          {body}
        </section>
      )}
      <button
        className="chat-fab"
        onClick={() => (open ? closePanel() : setOpen(true))}
        aria-label={open ? 'Close chat' : 'Open live chat'}
        aria-expanded={open}
      >
        {open ? <X size={24} /> : <MessageCircle size={24} />}
        {!open && <span>Chat with us</span>}
        {unread > 0 && <b className="chat-dot">{unread}</b>}
      </button>
    </div>
  )
}
