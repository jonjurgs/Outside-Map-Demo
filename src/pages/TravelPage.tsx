import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useSession } from '../App'
import { Amenity, PlaceDetail, users } from '../data'
import { Season, Stay, featuredBySeason, seasons, stayTypes, stays, travelArticles } from '../stays'
import { BookModal } from '../components/Modals'

type Sort = 'popular' | 'rated' | 'recent'
const PER_PAGE = 12

export default function TravelPage() {
  const [params, setParams] = useSearchParams()
  const season = (params.get('season') as Season) || 'winter'
  const s = seasons.find(x => x.id === season) ?? seasons[0]
  const { requireMember } = useSession()
  const [where, setWhere] = useState('')
  const [type, setType] = useState('Any')
  const [query, setQuery] = useState({ where: '', type: 'Any' })
  const [sort, setSort] = useState<Sort>('popular')
  const [page, setPage] = useState(1)
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [booking, setBooking] = useState<Stay | undefined>()
  const [toast, setToast] = useState('')
  const featRef = useRef<HTMLDivElement>(null)
  const gridTop = useRef<HTMLDivElement>(null)
  const readRef = useRef<HTMLDivElement>(null)

  const setSeason = (id: Season) => { setParams({ season: id }); setPage(1) }
  const toggleSave = (id: string) => {
    if (!requireMember('save stays to your Stays & Eats')) return
    setSaved(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  const featured = featuredBySeason[season].map(id => stays.find(x => x.id === id)!)
  const results = useMemo(() => {
    const q = query.where.trim().toLowerCase()
    const list = stays.filter(x => (!q || (x.name + x.location + x.area + x.kind).toLowerCase().includes(q)) && (query.type === 'Any' || x.kind.split(' · ')[0] === query.type))
    return list.sort((a, b) => sort === 'popular' ? b.saves - a.saves : sort === 'rated' ? (b.rating - a.rating) || (b.reviews - a.reviews) : a.addedDaysAgo - b.addedDaysAgo)
  }, [query, sort])
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const goPage = (p: number) => { setPage(p); gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const search = () => { setQuery({ where, type }); setPage(1) }
  const scrollFeat = (dir: number) => featRef.current?.scrollBy({ left: dir * 466, behavior: 'smooth' })

  const asPlace = (x: Stay): Amenity => ({ id: x.id, cat: 'Lodging', name: x.name, lat: 0, lng: 0, note: '' })
  const asDetail = (x: Stay): PlaceDetail => ({ img: x.img, kind: x.kind, price: `from $${x.price[season]} / night`, rating: x.rating, reviews: x.reviews, address: `${x.area} · ${x.location}`, hours: '', highlights: x.highlights, cta: x.cta, partner: 'our booking partner' })

  return (
    <div className="travel-page">
      <header className="travel-head">
        <div className="eyebrow">Travel  ›  Stays</div>
        <h1>Looking for a destination? We've got you covered!</h1>
        <p className="muted">Hotels, resorts and rentals at ski towns across the U.S., picked and reviewed by Outside members. Book with our partners at the same price.</p>
      </header>

      <div className="season-tabs" role="tablist">
        {seasons.map(x => (
          <button key={x.id} role="tab" aria-selected={x.id === season} className={x.id === season ? 'on' : ''} onClick={() => setSeason(x.id)}>
            <b>{x.label}</b><span>{x.sub}</span>
          </button>
        ))}
      </div>

      <form className="stay-search" onSubmit={e => { e.preventDefault(); search() }}>
        <label><span className="eyebrow">Where</span><input value={where} onChange={e => setWhere(e.target.value)} placeholder="Resort, town or hotel" /></label>
        <label><span className="eyebrow">Check in – Check out</span><input defaultValue="Fri, Jan 9 – Sun, Jan 11" /></label>
        <label><span className="eyebrow">Guests</span><input defaultValue="2 adults · 1 room" /></label>
        <label><span className="eyebrow">Stay type</span><select value={type} onChange={e => setType(e.target.value)}>{stayTypes.map(t => <option key={t}>{t}</option>)}</select></label>
        <button className="btn primary" type="submit">Search stays</button>
      </form>

      <section>
        <div className="section-row">
          <div>
            <h2>Featured {s.label.toLowerCase()} stays</h2>
            <p className="small muted">{s.blurb}</p>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="arrow" aria-label="Scroll left" onClick={() => scrollFeat(-1)}>‹</button>
            <button className="arrow" aria-label="Scroll right" onClick={() => scrollFeat(1)}>›</button>
          </div>
        </div>
        <div className="featured-row" ref={featRef}>
          {featured.map(x => {
            const u = x.tip ? users[x.tip.user] : undefined
            return (
              <article key={x.id} className="card featured-stay">
                <div className="hero" style={{ backgroundImage: `url(${x.img})` }}>
                  <span className="badge">Featured</span>
                  <SaveBtn on={saved.has(x.id)} onClick={() => toggleSave(x.id)} />
                </div>
                <div className="body">
                  <div className="type-tag"><i style={{ background: '#7B4CE0' }} />{x.kind.toUpperCase()}</div>
                  <h3>{x.name}</h3>
                  <div className="loc"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="currentColor"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>{x.location}</div>
                  <div className="rating-line"><span className="stars">★</span> <b>{x.rating}</b> <span className="muted">({x.reviews.toLocaleString()} reviews) ·</span> <b>from ${x.price[season]} / night</b></div>
                  <p className="small muted">{x.area}</p>
                  <ul className="highlights">{x.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                  {x.tip && u && (
                    <Link className="member-tip" to={x.tip.user === 'alex' ? '/profile' : `/u/${x.tip.user}`} aria-label={`View ${u.name}'s profile`}><img className="avatar" src={u.avatar} alt="" /><div><b className="small">{u.name} · member tip</b><p className="small muted">“{x.tip.text}”</p></div><span className="go" aria-hidden="true">›</span></Link>
                  )}
                  <div className="row" style={{ gap: 10 }}>
                    <button className="btn primary" style={{ flex: 1 }} onClick={() => setBooking(x)}>{x.cta}</button>
                    {x.mapPlace && <Link className="btn secondary" to={`/?place=${x.mapPlace}`}>View on map</Link>}
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section ref={gridTop} style={{ scrollMarginTop: 80 }}>
        <div className="section-row">
          <div>
            <h2>All {s.label.toLowerCase()} stays</h2>
            <p className="small muted">{results.length} stays{query.where || query.type !== 'Any' ? ' match your search' : ''} · prices for Jan 9–11, 2 adults</p>
          </div>
          <div className="row sort-chips" style={{ gap: 8 }}>
            <span className="small muted">Sort by</span>
            {([['popular', 'Most popular'], ['rated', 'Highest rated'], ['recent', 'Most recent']] as const).map(([k, l]) => (
              <button key={k} className={'chip' + (sort === k ? ' on' : '')} onClick={() => { setSort(k); setPage(1) }}>{l}</button>
            ))}
          </div>
        </div>
        {shown.length === 0 && <p className="muted">No stays match. Try another resort, town or stay type.</p>}
        <div className="stay-grid">
          {shown.map(x => (
            <article key={x.id} className="card stay-card" onClick={() => setBooking(x)}>
              <div className="photo" style={{ backgroundImage: `url(${x.img})` }}>
                {sort === 'recent' && x.addedDaysAgo <= 3 && <span className="badge">New</span>}
                <SaveBtn on={saved.has(x.id)} onClick={e => { e.stopPropagation(); toggleSave(x.id) }} />
              </div>
              <div className="body">
                <div className="type-tag"><i style={{ background: '#7B4CE0' }} />{x.kind.toUpperCase()}</div>
                <h3>{x.name}</h3>
                  <div className="loc"><svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="currentColor"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>{x.location}</div>
                <p className="small muted">{x.area}</p>
                <div className="small"><span className="stars">★</span> <b>{x.rating}</b> <span className="muted">({x.reviews.toLocaleString()})</span></div>
                <div className="foot">
                  <span><b className="price">${x.price[season]}</b> <span className="xs muted">/ night</span></span>
                  <span className="xs muted">{sort === 'recent' ? `Reviewed ${x.addedDaysAgo === 1 ? 'yesterday' : x.addedDaysAgo + 'd ago'}` : `♡ ${x.saves >= 1000 ? (x.saves / 1000).toFixed(1) + 'k' : x.saves} saves`}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
        {pages > 1 && (
          <nav className="pagination" aria-label="Pages">
            <button disabled={page === 1} onClick={() => goPage(page - 1)}>‹ Prev</button>
            {Array.from({ length: pages }, (_, i) => i + 1).map(p => <button key={p} className={p === page ? 'on' : ''} aria-current={p === page} onClick={() => goPage(p)}>{p}</button>)}
            <button disabled={page === pages} onClick={() => goPage(page + 1)}>Next ›</button>
          </nav>
        )}
        <p className="xs muted" style={{ textAlign: 'center' }}>Showing {results.length ? (page - 1) * PER_PAGE + 1 : 0}–{Math.min(page * PER_PAGE, results.length)} of {results.length} stays</p>
      </section>

      <section>
        <div className="section-row">
          <div>
            <h2>Plan your trip: stories from Outside</h2>
            <p className="small muted">Resort and lodging guides from SKI, Outside, Trail Runner and more.</p>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="arrow" aria-label="Scroll left" onClick={() => readRef.current?.scrollBy({ left: -340, behavior: 'smooth' })}>‹</button>
            <button className="arrow" aria-label="Scroll right" onClick={() => readRef.current?.scrollBy({ left: 340, behavior: 'smooth' })}>›</button>
          </div>
        </div>
        <div className="article-row" ref={readRef}>
          {[...travelArticles].sort((a, b) => Number(b.seasons.includes(season)) - Number(a.seasons.includes(season))).map(a => (
            <a key={a.url} className="card read-card" href={a.url} target="_blank" rel="noreferrer">
              <img src={a.img} alt="" />
              <div className="body">
                <div className="eyebrow">{a.source}</div>
                <h3>{a.title}</h3>
                <p className="small muted">{a.dek}</p>
                <span className="small read-more">Read on {a.source === 'Outside' ? 'outsideonline.com' : a.source === 'SKI' ? 'skimag.com' : 'trailrunnermag.com'} ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {booking && <BookModal place={asPlace(booking)} detail={asDetail(booking)} onClose={() => setBooking(undefined)} onDone={m => { setBooking(undefined); setToast(m); setTimeout(() => setToast(''), 3000) }} />}
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function SaveBtn({ on, onClick }: { on: boolean; onClick: (e: React.MouseEvent) => void }) {
  return <button className={'save-btn' + (on ? ' on' : '')} aria-pressed={on} aria-label={on ? 'Saved' : 'Save'} onClick={onClick}>{on ? '♥' : '♡'}</button>
}
