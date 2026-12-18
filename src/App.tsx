import { createContext, useContext, useState, ReactNode } from 'react'
import { NavLink, Navigate, Route, Routes, Link, useLocation } from 'react-router-dom'
import MapPage from './pages/MapPage'
import ProfilePage from './pages/ProfilePage'
import OutingPage from './pages/OutingPage'
import TravelPage from './pages/TravelPage'
import OutingsPage from './pages/OutingsPage'
import GearPage from './pages/GearPage'
import { JoinModal } from './components/Modals'
import { users } from './data'

type Session = { loggedIn: boolean; setLoggedIn: (v: boolean) => void; requireMember: (why: string) => boolean; liked: Set<string>; toggleLike: (pinId: string) => void }
const SessionCtx = createContext<Session>({ loggedIn: true, setLoggedIn: () => {}, requireMember: () => true, liked: new Set(), toggleLike: () => {} })
export const useSession = () => useContext(SessionCtx)

function Nav() {
  const { loggedIn, setLoggedIn } = useSession()
  const [open, setOpen] = useState(false)
  const me = users.alex
  return (
    <header className="nav">
      <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>☰</button>
      <Link to="/" className="logo"><img src="img/outside-logo.svg" alt="Outside" /></Link>
      <nav className={'links' + (open ? ' open' : '')} onClick={() => setOpen(false)}>
        <NavLink to="/" end>Map</NavLink>
        <NavLink to="/outings">Outings</NavLink>
        <NavLink to="/gear">Gear</NavLink>
        <NavLink to="/travel">Travel</NavLink>
      </nav>
      <div className="account">
        <button className="demo-toggle" title="Demo only: switch between a member and a logged-out visitor" onClick={() => setLoggedIn(!loggedIn)}>
          Demo: {loggedIn ? 'member' : 'logged out'}
        </button>
        {loggedIn ? (
          <Link to="/profile" className="row" style={{ textDecoration: 'none', gap: 10 }}>
            <span className="hi">Hi {me.name.split(' ')[0]}!</span>
            <img className="avatar ringed" src={me.avatar} alt="" />
            <span className="nav-points" title="Your community points">{(me.points ?? 0).toLocaleString()} pts</span>
          </Link>
        ) : (
          <>
            <span className="hi" style={{ cursor: 'pointer' }} onClick={() => setLoggedIn(true)}>Sign in</span>
            <button className="btn primary small" onClick={() => setLoggedIn(true)}>Join Now</button>
          </>
        )}
      </div>
    </header>
  )
}

function SessionProvider({ children }: { children: ReactNode }) {
  const [loggedIn, setLoggedIn] = useState(true)
  const [joinWhy, setJoinWhy] = useState<string | null>(null)
  const requireMember = (why: string) => {
    if (loggedIn) return true
    setJoinWhy(why)
    return false
  }
  // Pins the member has liked (kept for the session so cards and panels agree)
  const [liked, setLiked] = useState<Set<string>>(new Set())
  const toggleLike = (pinId: string) => {
    if (!requireMember('like this pin')) return
    setLiked(prev => { const n = new Set(prev); n.has(pinId) ? n.delete(pinId) : n.add(pinId); return n })
  }
  return (
    <SessionCtx.Provider value={{ loggedIn, setLoggedIn, requireMember, liked, toggleLike }}>
      {children}
      {joinWhy && <JoinModal why={joinWhy} onClose={() => setJoinWhy(null)} onJoin={() => { setLoggedIn(true); setJoinWhy(null) }} />}
    </SessionCtx.Provider>
  )
}

export default function App() {
  const loc = useLocation()
  return (
    <SessionProvider>
      <Nav />
      <main key={loc.pathname.split('/')[1]}>
        <Routes>
          <Route path="/" element={<MapPage />} />
          <Route path="/travel" element={<TravelPage />} />
          <Route path="/outings" element={<OutingsPage />} />
          <Route path="/community" element={<Navigate to="/outings" replace />} />
          <Route path="/gear" element={<GearPage />} />
          <Route path="/profile" element={<ProfilePage userId="alex" />} />
          <Route path="/profile/:tab" element={<ProfilePage userId="alex" />} />
          <Route path="/u/:userId" element={<ProfilePage />} />
          <Route path="/u/:userId/:tab" element={<ProfilePage />} />
          <Route path="/outing/:id" element={<OutingPage />} />
        </Routes>
      </main>
    </SessionProvider>
  )
}
