import { useEffect, useState } from 'react'
import { LogOut, RefreshCw, Mail, Phone, Lock } from 'lucide-react'
import { supabase } from '../lib/supabase'
import AdminChats from './AdminChats'

const STATUS_LABEL = { new: 'New', contacted: 'Contacted', closed: 'Closed' }
const SOURCE_LABEL = { quote: 'Quote request', contact: 'Contact message' }

function formatDate(value) {
  return new Date(value).toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' })
}

/* ---------- login ---------- */

function LoginForm() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const d = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true)
    setError('')
    const { error: err } = await supabase.auth.signInWithPassword({
      email: String(d.email).trim(),
      password: String(d.password),
    })
    if (err) setError('Wrong email or password.')
    setBusy(false)
  }

  return (
    <div className="admin-login">
      <span className="admin-lock"><Lock size={22} /></span>
      <h1>Staff login</h1>
      <p>This area is for RANPOWER staff only.</p>
      <form className="form" onSubmit={handleSubmit}>
        <label>
          Email
          <input name="email" type="email" required autoComplete="username" />
        </label>
        <label>
          Password
          <input name="password" type="password" required autoComplete="current-password" />
        </label>
        {error && <p className="form-error" role="alert">{error}</p>}
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}

/* ---------- one request ---------- */

function RequestCard({ row, onStatus }) {
  const phone = row.phone ? row.phone.replace(/[^\d+]/g, '') : ''
  return (
    <article className={`req req-${row.status}`}>
      <header className="req-head">
        <div>
          <h3>{row.name}</h3>
          <p className="req-date">{formatDate(row.created_at)}</p>
        </div>
        <span className={`badge badge-${row.status}`}>{STATUS_LABEL[row.status]}</span>
      </header>

      <p className="req-type">
        {SOURCE_LABEL[row.source] || row.source}
        {row.product ? `: ${row.product}` : ''}
      </p>
      {row.details && <p className="req-details">{row.details}</p>}
      <p className="req-message">{row.message}</p>

      <div className="req-contact">
        <a href={`mailto:${encodeURIComponent(row.email)}`}><Mail size={16} /> {row.email}</a>
        {phone && <a href={`tel:${phone}`}><Phone size={16} /> {row.phone}</a>}
        {row.company && <span>{row.company}</span>}
      </div>

      <div className="req-actions">
        {row.status !== 'contacted' && (
          <button className="btn btn-ghost btn-small" onClick={() => onStatus(row.id, 'contacted')}>
            Mark contacted
          </button>
        )}
        {row.status !== 'closed' && (
          <button className="btn btn-ghost btn-small" onClick={() => onStatus(row.id, 'closed')}>
            Close
          </button>
        )}
        {row.status !== 'new' && (
          <button className="btn btn-ghost btn-small" onClick={() => onStatus(row.id, 'new')}>
            Reopen
          </button>
        )}
      </div>
    </article>
  )
}

/* ---------- dashboard ---------- */

function Dashboard({ session }) {
  const [state, setState] = useState('loading') // loading | ready | error
  const [isAdmin, setIsAdmin] = useState(false)
  const [rows, setRows] = useState([])
  const [filter, setFilter] = useState('all')
  const [notice, setNotice] = useState('')

  const [reloadKey, setReloadKey] = useState(0)
  const [section, setSection] = useState('requests') // requests | chats
  const [waiting, setWaiting] = useState(0) // chats waiting for a reply

  useEffect(() => {
    let cancelled = false
    async function load() {
      const { data: admin, error: adminError } = await supabase.rpc('is_admin')
      if (cancelled) return
      if (adminError) {
        setState('error')
        return
      }
      setIsAdmin(admin === true)
      if (admin !== true) {
        setState('ready')
        return
      }
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false })
      if (cancelled) return
      if (error) {
        setState('error')
        return
      }
      setRows(data)
      setState('ready')
    }
    load()
    return () => {
      cancelled = true
    }
  }, [reloadKey])

  async function changeStatus(id, status) {
    const before = rows
    setNotice('')
    setRows(rows.map((r) => (r.id === id ? { ...r, status } : r)))
    const { data, error } = await supabase
      .from('inquiries')
      .update({ status })
      .eq('id', id)
      .select('id')
    if (error || !data || data.length === 0) {
      setRows(before)
      setNotice('Could not update this request. Please try again.')
    }
  }

  const counts = {
    all: rows.length,
    new: rows.filter((r) => r.status === 'new').length,
    contacted: rows.filter((r) => r.status === 'contacted').length,
    closed: rows.filter((r) => r.status === 'closed').length,
  }
  const shown = filter === 'all' ? rows : rows.filter((r) => r.status === filter)

  return (
    <div className="admin">
      <div className="admin-top">
        <div>
          <h1>{section === 'chats' ? 'Chats' : 'Requests'}</h1>
          <p className="admin-user">Signed in as {session.user.email}</p>
        </div>
        <div className="admin-top-actions">
          <button
            className="btn btn-ghost btn-small"
            onClick={() => {
              setState('loading')
              setReloadKey((k) => k + 1)
            }}
          >
            <RefreshCw size={16} /> Refresh
          </button>
          <button className="btn btn-ghost btn-small" onClick={() => supabase.auth.signOut()}>
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </div>

      {state === 'loading' && <p className="admin-note">Loading...</p>}

      {state === 'error' && (
        <p className="form-error" role="alert">
          Could not load requests. Check your internet connection and press Refresh.
        </p>
      )}

      {state === 'ready' && !isAdmin && (
        <p className="admin-note">
          This account is signed in, but it is not on the staff list, so it cannot see requests.
          Ask the site owner to add {session.user.email} to the staff list.
        </p>
      )}

      {state === 'ready' && isAdmin && (
        <div className="admin-sections" role="tablist" aria-label="Staff sections">
          <button
            role="tab"
            aria-selected={section === 'requests'}
            className={`admin-section-tab ${section === 'requests' ? 'is-active' : ''}`}
            onClick={() => setSection('requests')}
          >
            Requests
          </button>
          <button
            role="tab"
            aria-selected={section === 'chats'}
            className={`admin-section-tab ${section === 'chats' ? 'is-active' : ''}`}
            onClick={() => setSection('chats')}
          >
            Chats {waiting > 0 && <span className="waiting-count">{waiting}</span>}
          </button>
        </div>
      )}

      {state === 'ready' && isAdmin && (
        <div hidden={section !== 'chats'}>
          <AdminChats onWaiting={setWaiting} />
        </div>
      )}

      {state === 'ready' && isAdmin && section === 'requests' && (
        <>
          <div className="admin-tabs" role="tablist">
            {['all', 'new', 'contacted', 'closed'].map((f) => (
              <button
                key={f}
                role="tab"
                aria-selected={filter === f}
                className={`admin-tab ${filter === f ? 'is-active' : ''}`}
                onClick={() => setFilter(f)}
              >
                {f === 'all' ? 'All' : STATUS_LABEL[f]} <span>{counts[f]}</span>
              </button>
            ))}
          </div>

          {notice && <p className="form-error" role="alert">{notice}</p>}

          {shown.length === 0 ? (
            <p className="admin-note">No requests here yet.</p>
          ) : (
            <div className="req-list">
              {shown.map((r) => (
                <RequestCard key={r.id} row={r} onStatus={changeStatus} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

/* ---------- page ---------- */

export default function AdminPage() {
  const [session, setSession] = useState(undefined) // undefined = still checking

  useEffect(() => {
    document.title = 'Staff | RANPOWER'
    const meta = document.createElement('meta')
    meta.name = 'robots'
    meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    return () => meta.remove()
  }, [])

  useEffect(() => {
    if (!supabase) return
    supabase.auth.getSession().then(({ data }) => setSession(data.session))
    const { data: sub } = supabase.auth.onAuthStateChange((_event, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [])

  let content
  if (!supabase) {
    content = (
      <p className="admin-note">
        The database is not connected on this website yet, so there is nothing to show.
      </p>
    )
  } else if (session === undefined) {
    content = <p className="admin-note">Loading...</p>
  } else if (!session || session.user.is_anonymous) {
    content = <LoginForm />
  } else {
    content = <Dashboard session={session} />
  }

  return (
    <section className="section admin-section">
      <div className="container">{content}</div>
    </section>
  )
}
