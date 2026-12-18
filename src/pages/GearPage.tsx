import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useSession } from '../App'
import { users } from '../data'
import { Activity, Product, activities, activityBlurb, featuredGear, products } from '../gear'

type Sort = 'popular' | 'rated' | 'recent' | 'price'
const PER_PAGE = 12
const k = (n: number) => (n >= 1000 ? (n / 1000).toFixed(1) + 'k' : String(n))
const money = (n: number) => '$' + n.toLocaleString()
const profileLink = (id: string) => (id === 'alex' ? '/profile' : `/u/${id}`)
// A few member faces for the "used by" stack
const faces = ['jess', 'sam', 'kai', 'rosa', 'lee', 'maya']

function Rating({ p }: { p: Product }) {
  return <span className="small"><span className="stars">★</span> <b>{p.rating.toFixed(1)}</b> <span className="muted">({k(p.reviews)})</span></span>
}

export default function GearPage() {
  const [params, setParams] = useSearchParams()
  const act = (activities.find(a => a === params.get('activity')) ?? 'Skiing') as Activity
  const { requireMember } = useSession()
  const [draft, setDraft] = useState('')
  const [query, setQuery] = useState('')
  const [cat, setCat] = useState('All')
  const [sort, setSort] = useState<Sort>('popular')
  const [page, setPage] = useState(1)
  const [saved, setSaved] = useState<Set<string>>(new Set())
  const [locker, setLocker] = useState<Set<string>>(new Set(['g1', 'g2', 'g3', 'g4', 'g5', 'g6']))
  const [toast, setToast] = useState('')
  const featRef = useRef<HTMLDivElement>(null)
  const gridTop = useRef<HTMLDivElement>(null)

  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2600) }
  const setAct = (a: Activity) => { setParams({ activity: a }); setCat('All'); setPage(1) }
  const toggleSave = (id: string) => {
    if (!requireMember('save gear to your wishlist')) return
    setSaved(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  const addToLocker = (p: Product) => {
    if (!requireMember('add gear to your locker')) return
    setLocker(prev => new Set(prev).add(p.id)); flash(`Added ${p.name} to your ${act} locker`)
  }

  const inAct = products.filter(p => p.acts.includes(act))
  const cats = ['All', ...Array.from(new Set(inAct.map(p => p.cat)))]
  const featured = featuredGear[act].map(id => products.find(p => p.id === id)!)
  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = inAct.filter(p => (!q || (p.brand + ' ' + p.name + ' ' + p.cat).toLowerCase().includes(q)) && (cat === 'All' || p.cat === cat))
    return list.sort((a, b) => sort === 'popular' ? b.owners - a.owners : sort === 'rated' ? (b.rating - a.rating) || (b.reviews - a.reviews) : sort === 'recent' ? a.addedDaysAgo - b.addedDaysAgo : a.price - b.price)
  }, [act, query, cat, sort])
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const goPage = (p: number) => { setPage(p); gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

  return (
    <div className="travel-page gear-page">
      <header className="travel-head">
        <div className="eyebrow">Gear  ›  {act}</div>
        <h1>Gear the community swears by</h1>
        <p className="muted">{activityBlurb[act]} Shop with our partners at the same price.</p>
      </header>

      <form className="stay-search community-search" onSubmit={e => { e.preventDefault(); setQuery(draft); setPage(1) }}>
        <label><span className="eyebrow">Search gear</span><input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Brand, product or category" /></label>
        <label><span className="eyebrow">Activity</span><select value={act} onChange={e => setAct(e.target.value as Activity)}>{activities.map(a => <option key={a}>{a}</option>)}</select></label>
        <button className="btn primary" type="submit">Search gear</button>
      </form>
      <div className="chips place-chips" style={{ marginTop: -20 }} role="group" aria-label="Category">
        <span className="small muted">Category:</span>
        {cats.map(c => <button key={c} className={'chip' + (cat === c ? ' on' : '')} onClick={() => { setCat(c); setPage(1) }}>{c}</button>)}
      </div>

      <section>
        <div className="section-row">
          <div>
            <h2>Featured {act.toLowerCase()} gear</h2>
            <p className="small muted">Picked by Outside editors and the most-loved items in member lockers.</p>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="arrow" aria-label="Scroll left" onClick={() => featRef.current?.scrollBy({ left: -466, behavior: 'smooth' })}>‹</button>
            <button className="arrow" aria-label="Scroll right" onClick={() => featRef.current?.scrollBy({ left: 466, behavior: 'smooth' })}>›</button>
          </div>
        </div>
        <div className="featured-row" ref={featRef}>
          {featured.map((p, i) => {
            const u = p.tip ? users[p.tip.user] : undefined
            const owned = locker.has(p.id)
            return (
              <article key={p.id} className="card featured-stay featured-gear">
                <div className="hero product-hero" style={{ backgroundImage: `url(${p.img})` }}>
                  <span className="badge">{i === 0 ? 'Editor pick' : 'Member favorite'}</span>
                  <SaveBtn on={saved.has(p.id)} onClick={() => toggleSave(p.id)} />
                </div>
                <div className="body">
                  <div className="eyebrow">{p.brand} · {p.cat}</div>
                  <h3>{p.name}</h3>
                  <div className="row" style={{ gap: 10, justifyContent: 'space-between' }}><Rating p={p} /><b className="price">{money(p.price)}</b></div>
                  {p.blurb && <p className="small muted">{p.blurb}</p>}
                  <UsedBy n={p.owners} />
                  {p.tip && u && (
                    <Link className="member-tip" to={profileLink(p.tip.user)} aria-label={`View ${u.name}'s profile`}><img className="avatar" src={u.avatar} alt="" /><div><b className="small">{u.name}{u.editor ? ' · editor' : ' · in their locker'}</b><p className="small muted">“{p.tip.text}”</p></div><span className="go" aria-hidden="true">›</span></Link>
                  )}
                  <div className="row" style={{ gap: 10 }}>
                    <button className="btn primary" style={{ flex: 1 }} onClick={() => flash(`Demo: opens ${p.brand} ${p.name} at our shop partner`)}>Shop {money(p.price)}</button>
                    <button className="btn secondary" onClick={() => addToLocker(p)} disabled={owned}>{owned ? '✓ In my locker' : '+ My locker'}</button>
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
            <h2>{cat === 'All' ? `All ${act.toLowerCase()} gear` : `${act} · ${cat}`}</h2>
            <p className="small muted">{results.length} items{query ? ` matching “${query}”` : ''} · rated by members who own them</p>
          </div>
          <div className="row sort-chips" style={{ gap: 8 }}>
            <span className="small muted">Sort by</span>
            {([['popular', 'Most popular'], ['rated', 'Highest rated'], ['recent', 'Most recent'], ['price', 'Price: low to high']] as const).map(([key, l]) => (
              <button key={key} className={'chip' + (sort === key ? ' on' : '')} onClick={() => { setSort(key); setPage(1) }}>{l}</button>
            ))}
          </div>
        </div>
        {shown.length === 0 && <p className="muted">No gear matches. Try another brand, product or category.</p>}
        <div className="stay-grid">
          {shown.map(p => (
            <article key={p.id} className="card stay-card product-card">
              <div className="photo product-photo" style={{ backgroundImage: `url(${p.img})` }}>
                {sort === 'recent' && p.addedDaysAgo <= 3 && <span className="badge">New</span>}
                <SaveBtn on={saved.has(p.id)} onClick={() => toggleSave(p.id)} />
              </div>
              <div className="body">
                <div className="eyebrow">{p.brand} · {p.cat}</div>
                <h3>{p.name}</h3>
                <Rating p={p} />
                <div className="foot">
                  <b className="price">{money(p.price)}</b>
                  <span className="xs muted">{sort === 'recent' ? `Reviewed ${p.addedDaysAgo === 1 ? 'yesterday' : p.addedDaysAgo + 'd ago'}` : `In ${k(p.owners)} lockers`}</span>
                </div>
                <button className="btn tertiary small block" onClick={() => flash(`Demo: opens ${p.brand} ${p.name} at our shop partner`)}>Shop this item →</button>
              </div>
            </article>
          ))}
        </div>
        {pages > 1 && (
          <nav className="pagination" aria-label="Pages">
            <button disabled={page === 1} onClick={() => goPage(page - 1)}>‹ Prev</button>
            {Array.from({ length: pages }, (_, i) => i + 1).map(n => <button key={n} className={n === page ? 'on' : ''} aria-current={n === page} onClick={() => goPage(n)}>{n}</button>)}
            <button disabled={page === pages} onClick={() => goPage(page + 1)}>Next ›</button>
          </nav>
        )}
        <p className="xs muted" style={{ textAlign: 'center', marginTop: 12 }}>Looking for your own gear? <Link to="/profile/gear">Open your gear lockers</Link></p>
      </section>
      {toast && <div className="toast">{toast}</div>}
    </div>
  )
}

function UsedBy({ n }: { n: number }) {
  return (
    <div className="used-by">
      <span className="faces">{faces.slice(0, 3).map(id => <img key={id} className="avatar" src={users[id].avatar} alt="" />)}</span>
      <span className="xs muted">In <b>{k(n)}</b> member lockers</span>
    </div>
  )
}

function SaveBtn({ on, onClick }: { on: boolean; onClick: () => void }) {
  return <button className={'save-btn' + (on ? ' on' : '')} aria-pressed={on} aria-label={on ? 'Saved' : 'Save'} onClick={onClick}>{on ? '♥' : '♡'}</button>
}
