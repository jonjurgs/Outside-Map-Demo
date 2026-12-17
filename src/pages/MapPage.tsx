import { useEffect, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import ResortMap, { MapStyle } from '../components/ResortMap'
import { GearCard, PinCard } from '../components/Bits'
import { BookModal, DropPinModal, LiftTicketsModal } from '../components/Modals'
import { Amenity, Category, Pin, amenities, article, bookableCats, editor, gearCardFor, pins as allPins, placeDetails, stats, users, whenRank } from '../data'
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
  const [cats, setCats] = useState<Set<Category>>(new Set(['Parking', 'Lodges', 'Lodging', 'Town restaurants']))
  const [q, setQ] = useState('')
  const [selectedId, setSelectedId] = useState<string | undefined>()
  const [showFilters, setShowFilters] = useState(false)
  const [tickets, setTickets] = useState(false)
  const [dropping, setDropping] = useState(false)
  const [myPins, setMyPins] = useState<Pin[]>([])
  const [toast, setToast] = useState('')
  const [sort, setSort] = useState<'liked' | 'recent'>('liked')
  const [sortOpen, setSortOpen] = useState(false)
  useEffect(() => {
    if (!sortOpen) return
    const close = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest('.sort-menu')) setSortOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [sortOpen])
  const [placeId, setPlaceId] = useState<string | undefined>(params.get('place') || undefined)
  const [booking, setBooking] = useState<Amenity | undefined>()
  const place = amenities.find(a => a.id === placeId)
  const openPlace = (id: string) => { setPlaceId(id); setSelectedId(undefined) }
  const selectPin = (id?: string) => { setSelectedId(id); if (id) setPlaceId(undefined) }

  const pins = useMemo(() => {
    const list = [...myPins, ...allPins].filter(p => !q || (p.title + p.tip + users[p.user].name).toLowerCase().includes(q.toLowerCase()))
    return list.sort((a, b) => sort === 'recent' ? (whenRank(a.when) - whenRank(b.when)) || (b.likes - a.likes) : b.likes - a.likes)
  }, [q, myPins, sort])
  const shownAmenities = amenities.filter(a => cats.has(a.cat))
  const selected = pins.find(p => p.id === selectedId)
  // Keep the last pin rendered while the panel slides out
  // The right-hand drawer shows either a member pin or a lodging/restaurant place.
  // Keep the last item rendered while the drawer slides out.
  type Shown = { kind: 'pin'; pin: Pin } | { kind: 'place'; place: Amenity } | { kind: 'editor' }
  const [shown, setShown] = useState<Shown | undefined>()
  const [closing, setClosing] = useState(false)
  useEffect(() => {
    const active: Shown | undefined = selectedId === 'editor' ? { kind: 'editor' } : selected ? { kind: 'pin', pin: selected } : place ? { kind: 'place', place } : undefined
    if (active) { setShown(active); setClosing(false) } else if (shown) setClosing(true)
  }, [selected, place, selectedId])
  // Avatar clicked on the map: slide each card row so the selected card sits second.
  const [mapPick, setMapPick] = useState(0)
  const selectPinFromMap = (id?: string) => { selectPin(id); if (id) setMapPick(n => n + 1) }
  useEffect(() => {
    if (!mapPick || !selectedId) return
    requestAnimationFrame(() => document.querySelectorAll<HTMLElement>('.tray .carousel').forEach(row => {
      const card = row.querySelector<HTMLElement>(`[data-pin="${selectedId}"]`)
      if (!card || !row.offsetParent) return
      const gap = parseFloat(getComputedStyle(row).columnGap) || 16
      const prev = card.previousElementSibling as HTMLElement | null
      const delta = card.getBoundingClientRect().left - row.getBoundingClientRect().left
      row.scrollTo({ left: row.scrollLeft + delta - (prev ? prev.offsetWidth + gap : 0), behavior: 'smooth' })
    }))
  }, [mapPick])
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
        <h2>{sort === 'liked' ? 'Most-liked' : 'Most recent'} pins at Park City</h2>
        <div className="row" style={{ gap: 8 }}>
          <div className="sort-menu">
            <button className="chip" aria-haspopup="listbox" aria-expanded={sortOpen} onClick={() => setSortOpen(!sortOpen)}>Sort: {sort === 'liked' ? 'Most liked' : 'Most recent'} ▾</button>
            {sortOpen && (
              <ul role="listbox" className="sort-options">
                {([['liked', 'Most liked'], ['recent', 'Most recent']] as const).map(([k, label]) => (
                  <li key={k} role="option" aria-selected={sort === k} className={sort === k ? 'on' : ''} onClick={() => { setSort(k); setSortOpen(false); document.querySelectorAll('.tray .carousel').forEach(c => c.scrollTo({ left: 0 })) }}>{label}{sort === k && <span>✓</span>}</li>
                ))}
              </ul>
            )}
          </div>
          <button className="arrow" aria-label="Scroll left" onClick={e => scrollCards(e, -1)}>‹</button>
          <button className="arrow" aria-label="Scroll right" onClick={e => scrollCards(e, 1)}>›</button>
        </div>
      </div>
      <div className="carousel">
        <EditorCard selected={selectedId === 'editor'} onSelect={() => selectPin('editor')} />
        <div className="add-card">
          <b>Have you been here?</b>
          <button className="plus" aria-label="Share your experience" onClick={addPin}><svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg></button>
          <span className="small muted">{loggedIn ? 'Share your experience, photos and tips.' : 'Join free to share your experience, photos and tips.'}</span>
        </div>
        {pins.map(p => <PinCard key={p.id} pin={p} selected={p.id === selectedId} onSelect={() => selectPin(p.id)} />)}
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
          <div className="eyebrow" style={{ marginBottom: 8 }}>Featured · {article.source}</div>
          <a className="card article" href={article.url} target="_blank" rel="noreferrer">
            <img src={article.img} alt="" />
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
          <ResortMap style={style} pins={pins} amenities={shownAmenities} selectedId={selectedId} onSelect={selectPinFromMap} selectedAmenityId={placeId} onAmenitySelect={openPlace} isAmenityClickable={a => bookableCats.includes(a.cat) && !!placeDetails[a.id]} focusOffsetY={floatTray && window.innerWidth > 900 ? 190 : 0} center={floatTray ? [40.628, -111.528] : undefined} />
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

      {shown && (
        <aside className={'detail' + (closing ? ' closing' : '')} onAnimationEnd={() => { if (closing) { setShown(undefined); setClosing(false) } }}>
          <div className="sheet-handle" />
          <button className="close-x" aria-label="Close details" onClick={() => { setSelectedId(undefined); setPlaceId(undefined) }}>✕</button>
          {shown.kind === 'pin' ? <PinDetail pin={shown.pin} /> : shown.kind === 'editor' ? <EditorArticle /> : <PlacePanel place={shown.place} onBook={() => setBooking(shown.place)} />}
        </aside>
      )}

      {tickets && <LiftTicketsModal onClose={() => setTickets(false)} />}
      {booking && <BookModal place={booking} onClose={() => setBooking(undefined)} onDone={msg => { setBooking(undefined); setToast(msg); setTimeout(() => setToast(''), 3500) }} />}
      {dropping && <DropPinModal onClose={() => setDropping(false)} onPost={(title, tip) => {
        const p: Pin = { id: 'mine' + Date.now(), user: 'alex', title, tip: tip || 'New pin from Alex.', photos: ['img/ski-powder-bowl.jpg'], likes: 0, when: 'Just now', lat: 40.6440 + Math.random() * 0.02, lng: -111.5350 + Math.random() * 0.03, gear: [], outing: 'o1', sport: 'ski' }
        setMyPins([p, ...myPins]); setDropping(false); setSelectedId(p.id); setToast('Your pin is live for the season.'); setTimeout(() => setToast(''), 3000)
      }} />}
      {toast && <div style={{ position: 'fixed', bottom: 24, left: '50%', transform: 'translateX(-50%)', background: '#000', color: '#fff', padding: '12px 20px', borderRadius: 999, zIndex: 3000, fontWeight: 600 }}>{toast}</div>}
    </div>
  )
}

function EditorBadge() {
  return <span className="editor-badge" title="Outside editor"><svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 2l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.4 3.2 1.4 3.2-3 1.7-.9 3.3-3.4-.4L12 22l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.5 12 2.1 8.8l3-1.7.9-3.3 3.4.4z" fill="currentColor"/><path d="M8 12.2l2.6 2.6L16 9.4" stroke="#FFD100" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>Editor</span>
}

function EditorCard({ selected, onSelect }: { selected: boolean; onSelect: () => void }) {
  return (
    <article className={'card pin-card editor-card' + (selected ? ' selected' : '')} data-pin="editor" onClick={onSelect}>
      <div className="row">
        <img className="avatar" src={editor.avatar} alt="" />
        <div>
          <div style={{ fontWeight: 700 }}>{editor.name} <EditorBadge /></div>
          <div className="xs muted">{editor.role}</div>
        </div>
      </div>
      <div className="eyebrow">{editor.reviewed}</div>
      <h3>{article.title}</h3>
      <div className="media one"><img src={article.img} alt="" /></div>
      <span className="small read-review">Read the review →</span>
    </article>
  )
}

function EditorArticle() {
  const [following, setFollowing] = useState(false)
  const { requireMember } = useSession()
  return (
    <>
      <div className="row">
        <img className="avatar" src={editor.avatar} alt="" />
        <div>
          <div style={{ fontWeight: 700 }}>{editor.name} <EditorBadge /></div>
          <div className="xs muted">{editor.role}</div>
        </div>
        <div className="spacer" />
        <button className={'btn ' + (following ? 'primary' : 'secondary')} style={{ padding: '8px 14px' }} onClick={() => { if (requireMember('follow editors')) setFollowing(!following) }}>{following ? 'Following' : 'Follow'}</button>
      </div>
      <div className="eyebrow">{article.source} · {editor.reviewed}</div>
      <h2>{article.title}</h2>
      <img src={article.img} alt="" style={{ width: '100%', height: 220, objectFit: 'cover', borderRadius: 12 }} />
      <p className="pin-tip" style={{ fontWeight: 600 }}>{article.subhead}</p>
      <a className="btn primary" href={article.url} target="_blank" rel="noreferrer" style={{ textAlign: 'center' }}>Read the full article on skimag.com ↗</a>
      <p className="xs muted">Opens {article.source} in a new tab.</p>
    </>
  )
}

function PinDetail({ pin }: { pin: Pin }) {
  const u = users[pin.user]
  const { requireMember, loggedIn, liked, toggleLike } = useSession()
  const isLiked = liked.has(pin.id)
  const [following, setFollowing] = useState(false)
  const [skied, setSkied] = useState(false)
  const one = pin.photos.length === 1
  return (
    <>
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
      <div>
        <div className="eyebrow" style={{ marginBottom: 6 }}>My tip</div>
        <p className="pin-tip">“{pin.tip}”</p>
      </div>
      <Link to={`/outing/${pin.outing}#${pin.id}`} className="btn primary block">View {u.name.split(' ')[0]}'s trip →</Link>
      <div className="chips">
        <button className={'chip like' + (isLiked ? ' on' : '')} aria-pressed={isLiked} onClick={() => toggleLike(pin.id)}><span className="heart">{isLiked ? '♥' : '♡'}</span> {isLiked ? 'Liked' : 'Like'} ({pin.likes + (isLiked ? 1 : 0)})</button>
        <button className="chip" onClick={() => requireMember('mark tips as helpful')}>👍 Helpful ({Math.round(pin.likes / 12)})</button>
        <button className={'chip' + (skied ? ' on' : '')} onClick={() => requireMember('check in') && setSkied(!skied)}>⛷ I skied here too</button>
      </div>
      {pin.gear.length > 0 && (
        <div>
          <div className="eyebrow" style={{ marginBottom: 6 }}>My gear used</div>
          <div className="gear-grid small">{pin.gear.map(g => <GearCard key={g.item} g={gearCardFor(g)} small />)}</div>
        </div>
      )}
      {!loggedIn && <p className="xs muted" style={{ textAlign: 'center' }}>Join free to follow {u.name.split(' ')[0]} and save this tip.</p>}
    </>
  )
}

function PlacePanel({ place, onBook }: { place: Amenity; onBook: () => void }) {
  const d = placeDetails[place.id]
  const tipper = d.tip ? users[d.tip.user] : undefined
  const isFood = place.cat !== 'Lodging'
  return (
    <div className="place-panel">
      <img className="img place-hero" src={d.img} alt="" />
      <div className="type-tag"><i style={{ background: isFood ? '#F2762E' : '#7B4CE0' }} />{d.kind.toUpperCase()}</div>
      <h2>{place.name}</h2>
      <div className="row small" style={{ gap: 8 }}>
        <span className="stars">★</span><b>{d.rating.toFixed(1)}</b><span className="muted">({d.reviews.toLocaleString()} reviews)</span><span className="muted">·</span><b>{d.price}</b>
      </div>
      <div className="small muted">{d.address}<br />{d.hours}</div>
      <ul className="highlights">{d.highlights.map(h => <li key={h}>{h}</li>)}</ul>
      {d.tip && tipper && (
        <div className="member-tip">
          <img className="avatar" src={tipper.avatar} alt="" />
          <div><b className="small">{tipper.name}</b><p className="small muted">“{d.tip.text}”</p></div>
        </div>
      )}
      <button className="btn primary block" onClick={onBook}>{d.cta}</button>
      <p className="xs muted" style={{ textAlign: 'center' }}>Booking happens with {d.partner}. Outside may earn a commission.</p>
    </div>
  )
}
