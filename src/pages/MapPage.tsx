import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ResortMap, { MapStyle } from '../components/ResortMap'
import { PinCard } from '../components/Bits'
import { DropPinModal, LiftTicketsModal } from '../components/Modals'
import { Category, Pin, amenities, article, pins as allPins, stats, users } from '../data'
import { useSession } from '../App'

const PASSES = [
  { name: 'Epic Pass', note: 'Unlimited, no blackout dates' },
  { name: 'Epic Local Pass', note: 'Unlimited, holiday blackouts' },
  { name: 'Epic Day Pass', note: 'Pick 1 to 7 days' },
  { name: 'Lift tickets', note: 'Daily tickets, cheaper online' },
]
const ON_MOUNTAIN: Category[] = ['Parking', 'Lodges', 'Bathrooms', 'Pro shops', 'Restaurants', 'Lift tickets', 'Rentals', 'Ski school', 'First aid']
const AROUND_TOWN: { label: string; cat: Category }[] = [{ label: 'Lodging', cat: 'Lodging' }, { label: 'Restaurants', cat: 'Town restaurants' }, { label: 'Activities', cat: 'Activities' }]

export default function MapPage() {
  const { loggedIn, requireMember } = useSession()
  // Card tray floats over the map by default; ?tray=fit shows the earlier stacked layout with compact cards
  const [params] = useSearchParams()
  const floatTray = params.get('tray') !== 'fit'
  const [style, setStyle] = useState<MapStyle>('topo')
  const [cats, setCats] = useState<Set<Category>>(new Set(['Parking', 'Lodges']))
  const [q, setQ] = useState('')
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const [showFilters, setShowFilters] = useState(false)
  const [tickets, setTickets] = useState(false)
  const [dropping, setDropping] = useState(false)
  const [myPins, setMyPins] = useState<Pin[]>([])
  const [toast, setToast] = useState('')

  const pins = useMemo(() => {
    const list = [...myPins, ...allPins].filter(p => !q || (p.title + p.tip + users[p.user].name).toLowerCase().includes(q.toLowerCase()))
    return list.sort((a, b) => b.likes - a.likes)
  }, [q, myPins])
  const shownAmenities = amenities.filter(a => cats.has(a.cat))
  const selected = pins.find(p => p.id === selectedId)
  // Keep the last pin rendered while the panel slides out
  const [shownPin, setShownPin] = useState<Pin | undefined>()
  const [closing, setClosing] = useState(false)
  useEffect(() => { if (selected) { setShownPin(selected); setClosing(false) } else if (shownPin) setClosing(true) }, [selected])
  const scrollCards = (e: React.MouseEvent, dir: number) => (e.currentTarget.closest('.tray')?.querySelector('.carousel') as HTMLElement | null)?.scrollBy({ left: dir * 296, behavior: 'smooth' })

  const toggleCat = (c: Category) => {
    const n = new Set(cats)
    n.has(c) ? n.delete(c) : n.add(c)
    setCats(n)
  }

  const addPin = () => { if (requireMember('drop a pin')) setDropping(true) }

  const tray = (
    <div className="tray">
      <div className="carousel-head">
        <h2>Most-liked pins at Park City</h2>
        <div className="row" style={{ gap: 8 }}>
          <span className="chip">Sort: Most liked ▾</span>
          <button className="arrow" aria-label="Scroll left" onClick={e => scrollCards(e, -1)}>‹</button>
          <button className="arrow" aria-label="Scroll right" onClick={e => scrollCards(e, 1)}>›</button>
        </div>
      </div>
      <div className="carousel">
        <div className="add-card">
          <b>Have you been here?</b>
          <button className="plus" aria-label="Share your experience" onClick={addPin}>+</button>
          <span className="small muted">{loggedIn ? 'Share your experience, photos and tips.' : 'Join free to share your experience, photos and tips.'}</span>
        </div>
        {pins.map(p => <PinCard key={p.id} pin={p} selected={p.id === selectedId} onSelect={() => setSelectedId(p.id)} />)}
      </div>
    </div>
  )


  return (
    <div className="map-page">
      <aside className={'sidebar' + (showFilters ? ' show-filters' : '')}>
        <div className="resort">
          <h1>Park City Mountain</h1>
          <p className="small muted">Park City, Utah · Epic Pass resort + town</p>
        </div>
        <div className="row" style={{ gap: 8 }}>
          <input className="search" placeholder="Search runs, lodges, food…" value={q} onChange={e => setQ(e.target.value)} />
          <button className="chip filters-toggle" onClick={() => setShowFilters(!showFilters)}>⚙ Filters</button>
        </div>
        <div className="filter-group">
          <div className="eyebrow">Passes accepted</div>
          <ul className="pass-list">
            {PASSES.map(p => <li key={p.name} title={p.note}><span className="check">✓</span><b>{p.name}</b></li>)}
          </ul>
          <button className="btn secondary block" onClick={() => setTickets(true)}>📅 Lift tickets by date</button>
        </div>
        <div className="filters">
          <div className="filter-group">
            <div className="eyebrow">On the mountain</div>
            <div className="chips">{ON_MOUNTAIN.map(c => <button key={c} className={'chip' + (cats.has(c) ? ' on' : '')} onClick={() => toggleCat(c)}>{c}</button>)}</div>
          </div>
          <div className="filter-group">
            <div className="eyebrow">Around town</div>
            <div className="chips">{AROUND_TOWN.map(c => <button key={c.label} className={'chip' + (cats.has(c.cat) ? ' on' : '')} onClick={() => toggleCat(c.cat)}>{c.label}</button>)}</div>
          </div>
        </div>
        <div className="article-wrap">
          <a className="card article" href={article.url} target="_blank" rel="noreferrer">
            <img src={article.img} alt="" />
            <div className="eyebrow">Featured · {article.source}</div>
            <h3>{article.title}</h3>
            <p className="small muted">{article.subhead}</p>
          </a>
        </div>
      </aside>

      <section className={'center' + (floatTray ? ' tray-float' : '')}>
        <div className="stats-row">
          <div className="card stats">{stats.map(s => <div key={s.label} className="stat"><b>{s.value}</b><span>{s.label}</span></div>)}</div>
          <button className="btn primary add-pin" onClick={addPin}>+ Add pin</button>
        </div>

        <div className="map-wrap">
          <ResortMap style={style} pins={pins} amenities={shownAmenities} selectedId={selectedId} onSelect={setSelectedId} center={floatTray ? [40.628, -111.528] : undefined} />
          <div className="style-toggle">
            <button className={'chip' + (style === 'topo' ? ' on' : '')} onClick={() => setStyle('topo')}>Topo</button>
            <button className={'chip' + (style === 'satellite' ? ' on' : '')} onClick={() => setStyle('satellite')}>Satellite</button>
            <button className="chip" disabled title="Park City's illustrated trail map, once we have their permission">Trail map</button>
          </div>
          <div className="legend">
            <span><i style={{ color: '#1E9E5A' }}>●</i> Green</span>
            <span><i style={{ color: '#2F6FE4' }}>■</i> Blue</span>
            <span><i>◆</i> Black</span>
            <span><i>◆◆</i> Double black</span>
            <span className="muted">Photo pins = member posts · Colored pins = filters on</span>
          </div>
          {floatTray && <div className="tray-overlay">{tray}</div>}
        </div>

        {floatTray ? <div className="tray-below">{tray}</div> : tray}
      </section>

      {shownPin && <PinDetail pin={shownPin} closing={closing} onClose={() => setSelectedId(undefined)} onClosed={() => { setShownPin(undefined); setClosing(false) }} />}

      {tickets && <LiftTicketsModal onClose={() => setTickets(false)} />}
      {dropping && <DropPinModal onClose={() => setDropping(false)} onPost={(title, tip) => {
        const p: Pin = { id: 'mine' + Date.now(), user: 'alex', title, tip: tip || 'New pin from Alex.', photos: ['img/ski-powder-bowl.jpg'], likes: 0, when: 'Just now', lat: 40.6440 + Math.random() * 0.02, lng: -111.5350 + Math.random() * 0.03, gear: [], outing: 'o1', sport: 'ski' }
        setMyPins([p, ...myPins]); setDropping(false); setSelectedId(p.id); setToast('Your pin is live for the season.'); setTimeout(() => setToast(''), 3000)
      }} />}
      {toast && <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: '#000', color: '#fff', padding: '12px 20px', borderRadius: 999, zIndex: 3000, fontWeight: 600 }}>{toast}</div>}
    </div>
  )
}

function PinDetail({ pin, closing, onClose, onClosed }: { pin: Pin; closing: boolean; onClose: () => void; onClosed: () => void }) {
  const u = users[pin.user]
  const { requireMember, loggedIn } = useSession()
  const [following, setFollowing] = useState(false)
  const [skied, setSkied] = useState(false)
  const one = pin.photos.length === 1
  return (
    <aside className={'detail' + (closing ? ' closing' : '')} onAnimationEnd={() => closing && onClosed()}>
      <div className="sheet-handle" />
      <button className="close-x" aria-label="Close pin details" onClick={onClose}>✕</button>
      <div className="row">
        <Link to={pin.user === 'alex' ? '/profile' : `/u/${pin.user}`}><img className="avatar" src={u.avatar} alt="" /></Link>
        <div>
          <div style={{ fontWeight: 700 }}>{u.name}</div>
          <div className="xs muted">{u.pass} · Skied {pin.when.toLowerCase()}</div>
        </div>
        <div className="spacer" />
        {pin.user !== 'alex' && <button className={'btn small ' + (following ? 'tertiary' : 'secondary')} onClick={() => requireMember('follow members') && setFollowing(!following)}>{following ? 'Following' : 'Follow'}</button>}
      </div>
      <h2>{pin.title}</h2>
      <div className={'media' + (one ? ' one' : '')}>{pin.photos.map(p => <img key={p} className="img" src={p} alt="" />)}</div>
      <p className="muted" style={{ lineHeight: 1.5 }}>{pin.tip}</p>
      {pin.gear.length > 0 && (
        <div>
          <div className="eyebrow" style={{ marginBottom: 6 }}>Gear used</div>
          {pin.gear.map(g => <div key={g.item} className="gear-line"><span>{g.item}</span><a className="shop" href="#" onClick={e => e.preventDefault()}>Shop →</a></div>)}
        </div>
      )}
      <div className="chips">
        <button className="chip" onClick={() => requireMember('mark tips as helpful')}>👍 Helpful ({Math.round(pin.likes / 12)})</button>
        <button className={'chip' + (skied ? ' on' : '')} onClick={() => requireMember('check in') && setSkied(!skied)}>⛷ I skied here too</button>
        <button className="chip" onClick={() => requireMember('add a tip')}>💬 Add a tip</button>
      </div>
      <Link to={`/outing/${pin.outing}#${pin.id}`} className="btn primary block">View {u.name.split(' ')[0]}'s trip →</Link>
      {!loggedIn && <p className="xs muted" style={{ textAlign: 'center' }}>Join free to follow {u.name.split(' ')[0]} and save this tip.</p>}
    </aside>
  )
}
