import { useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useSession } from '../App'
import { Outing, outings, users } from '../data'
import { Member, ago, communityOutings, featuredOutings, k, members, popularPlaces, postedLabel } from '../community'

type OutingSort = 'popular' | 'recent'
type MemberSort = 'active' | 'popular' | 'recent'
const PER_PAGE = 9
const MEMBERS_SHOWN = 8

const profileLink = (id: string) => (id === 'alex' ? '/profile' : `/u/${id}`)
const matches = (q: string, ...fields: string[]) => !q || fields.join(' ').toLowerCase().includes(q)

const Pin = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" fill="currentColor" /><circle cx="12" cy="10" r="2.6" fill="#fff" /></svg>
)
const EditorBadge = () => <span className="editor-badge">✎ Editor</span>

export default function CommunityPage() {
  const [params, setParams] = useSearchParams()
  const where = params.get('where') ?? ''
  const q = where.trim().toLowerCase()
  const { requireMember, liked, toggleLike } = useSession()
  const [draft, setDraft] = useState(where)
  const [sport, setSport] = useState('Any')
  const [sport2, setSport2] = useState('Any') // applied activity filter
  const [sort, setSort] = useState<OutingSort>('popular')
  const [page, setPage] = useState(1)
  const [mSort, setMSort] = useState<MemberSort>('active')
  const [mQuery, setMQuery] = useState('')
  const [mAll, setMAll] = useState(false)
  const [following, setFollowing] = useState<Set<string>>(new Set(['jess', 'sam']))
  const featRef = useRef<HTMLDivElement>(null)
  const gridTop = useRef<HTMLDivElement>(null)

  const search = (place = draft) => { setDraft(place); setSport2(sport); setPage(1); setParams(place ? { where: place } : {}) }
  const follow = (id: string) => {
    if (!requireMember('follow members')) return
    setFollowing(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n })
  }
  const likeKey = (o: Outing) => 'outing:' + o.id
  const likes = (o: Outing) => (o.likes ?? 0) + (liked.has(likeKey(o)) ? 1 : 0)

  const featured = featuredOutings.map(id => outings.find(o => o.id === id)!)
  const results = useMemo(() => {
    const list = communityOutings.filter(o => (q || sport2 !== 'Any' || !featuredOutings.includes(o.id)) && matches(q, o.place, o.title) && (sport2 === 'Any' || o.sport === (sport2 === 'Skiing' ? 'ski' : 'snowboard')))
    return list.sort((a, b) => (sort === 'popular' ? (b.likes ?? 0) - (a.likes ?? 0) : (a.posted ?? 99) - (b.posted ?? 99)))
  }, [q, sport2, sort])
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE))
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const goPage = (p: number) => { setPage(p); gridTop.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

  const people = useMemo(() => {
    const mq = mQuery.trim().toLowerCase()
    const list = members.filter(m => matches(mq, m.name, m.handle, m.home) && matches(q, m.home, ...m.places))
    return list.sort((a, b) => (mSort === 'active' ? b.days - a.days : mSort === 'popular' ? b.followers - a.followers : a.lastActive - b.lastActive))
  }, [mQuery, mSort, q])
  const peopleShown = mAll ? people : people.slice(0, MEMBERS_SHOWN)

  return (
    <div className="travel-page community-page">
      <header className="travel-head">
        <div className="eyebrow">Community</div>
        <h1>See where the community is skiing</h1>
        <p className="muted">Real trips from Outside members: where they stayed, what they skied and the tips they'd tell a friend.</p>
      </header>

      <form className="stay-search community-search" onSubmit={e => { e.preventDefault(); search() }}>
        <label><span className="eyebrow">Location</span><input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Search a resort, town or region" /></label>
        <label><span className="eyebrow">Activity</span><select value={sport} onChange={e => setSport(e.target.value)}>{['Any', 'Skiing', 'Snowboarding'].map(t => <option key={t}>{t}</option>)}</select></label>
        <button className="btn primary" type="submit">Search outings</button>
      </form>
      <div className="chips place-chips" style={{ marginTop: -20 }}>
        <span className="small muted">Popular:</span>
        {popularPlaces.map(p => <button key={p} className={'chip' + (where === p ? ' on' : '')} onClick={() => search(where === p ? '' : p)}>{p}</button>)}
      </div>

      <section>
        <div className="section-row">
          <div>
            <h2>Featured member outings</h2>
            <p className="small muted">Hand-picked trips from members and Outside editors this week.</p>
          </div>
          <div className="row" style={{ gap: 8 }}>
            <button className="arrow" aria-label="Scroll left" onClick={() => featRef.current?.scrollBy({ left: -466, behavior: 'smooth' })}>‹</button>
            <button className="arrow" aria-label="Scroll right" onClick={() => featRef.current?.scrollBy({ left: 466, behavior: 'smooth' })}>›</button>
          </div>
        </div>
        <div className="featured-row" ref={featRef}>
          {featured.map(o => {
            const u = users[o.user]
            const on = liked.has(likeKey(o))
            return (
              <article key={o.id} className={'card featured-stay featured-outing' + (u.editor ? ' editor' : '')}>
                <Link to={`/outing/${o.id}`} className="hero" style={{ backgroundImage: `url(${o.cover})` }} aria-label={o.title}>
                  <span className="badge">{u.editor ? 'Editor pick' : 'Featured'}</span>
                  <span className="photo-count">▣ {o.photos.length}</span>
                </Link>
                <div className="body">
                  <div className="row author">
                    <Link to={profileLink(u.id)} className="row" style={{ textDecoration: 'none', gap: 10, minWidth: 0 }}>
                      <img className="avatar" src={u.avatar} alt="" />
                      <div style={{ minWidth: 0 }}><b className="small">{u.name}</b>{u.editor && <EditorBadge />}<div className="xs muted">{u.pass} · {k(u.followers)} followers</div></div>
                    </Link>
                    <div className="spacer" />
                    <FollowBtn on={following.has(u.id)} onClick={() => follow(u.id)} />
                  </div>
                  <h3><Link to={`/outing/${o.id}`}>{o.title}</Link></h3>
                  <div className="loc"><Pin />{o.place}</div>
                  <p className="small muted">{o.dates} · {o.tips} {o.tips === 1 ? 'tip' : 'tips'} · shared {postedLabel(o.posted ?? 0).toLowerCase()}</p>
                  {o.blurb && <p className="small quote">“{o.blurb}”</p>}
                  <div className="row" style={{ gap: 10 }}>
                    <Link className="btn primary" style={{ flex: 1 }} to={`/outing/${o.id}`}>View outing</Link>
                    <button className={'chip like' + (on ? ' on' : '')} aria-pressed={on} onClick={() => toggleLike(likeKey(o))}><span className="heart">{on ? '♥' : '♡'}</span> {k(likes(o))}</button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <div className="community-main">
        <section ref={gridTop} style={{ scrollMarginTop: 80, minWidth: 0 }}>
          <div className="section-row">
            <div>
              <h2>{where ? `Outings near ${where}` : 'More outings from the community'}</h2>
              <p className="small muted">{results.length} outings{q || sport2 !== 'Any' ? ' match your search' : ''}</p>
            </div>
            <div className="row sort-chips" style={{ gap: 8 }}>
              <span className="small muted">Sort by</span>
              {([['popular', 'Most popular'], ['recent', 'Most recent']] as const).map(([key, l]) => (
                <button key={key} className={'chip' + (sort === key ? ' on' : '')} onClick={() => { setSort(key); setPage(1) }}>{l}</button>
              ))}
            </div>
          </div>
          {shown.length === 0 && <p className="muted">No outings here yet. Try another resort or <button className="link-btn" onClick={() => search('')}>clear the search</button>.</p>}
          <div className="stay-grid outing-grid">
            {shown.map(o => {
              const u = users[o.user]
              const on = liked.has(likeKey(o))
              return (
                <article key={o.id} className="card stay-card outing-tile">
                  <Link to={`/outing/${o.id}`} className="photo" style={{ backgroundImage: `url(${o.cover})` }} aria-label={o.title}>
                    {sort === 'recent' && (o.posted ?? 99) <= 2 && <span className="badge">New</span>}
                    {u.editor && sort !== 'recent' && <span className="badge">Editor</span>}
                  </Link>
                  <div className="body">
                    <div className="loc"><Pin />{o.place}</div>
                    <h3><Link to={`/outing/${o.id}`}>{o.title}</Link></h3>
                    <Link to={profileLink(u.id)} className="row tile-author">
                      <img className="avatar" src={u.avatar} alt="" />
                      <span className="small"><b>{u.name}</b>{u.editor && <EditorBadge />}</span>
                    </Link>
                    <div className="foot">
                      <span className="xs muted">{o.dates} · {o.tips} {o.tips === 1 ? 'tip' : 'tips'}</span>
                      {sort === 'recent'
                        ? <span className="xs muted">{postedLabel(o.posted ?? 0)}</span>
                        : <button className={'like-mini' + (on ? ' on' : '')} aria-pressed={on} aria-label="Like" onClick={() => toggleLike(likeKey(o))}>{on ? '♥' : '♡'} {k(likes(o))}</button>}
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          {pages > 1 && (
            <nav className="pagination" aria-label="Pages">
              <button disabled={page === 1} onClick={() => goPage(page - 1)}>‹ Prev</button>
              {Array.from({ length: pages }, (_, i) => i + 1).map(p => <button key={p} className={p === page ? 'on' : ''} aria-current={p === page} onClick={() => goPage(p)}>{p}</button>)}
              <button disabled={page === pages} onClick={() => goPage(page + 1)}>Next ›</button>
            </nav>
          )}
        </section>

        <aside className="card members-col" aria-label="Members">
          <div className="members-head">
            <h2>Members</h2>
            <span className="xs muted">{people.length}{q ? ` who ski ${where}` : ' skiing this season'}</span>
          </div>
          <label className="member-search">
            <span aria-hidden="true">⌕</span>
            <input value={mQuery} onChange={e => setMQuery(e.target.value)} placeholder="Search members" aria-label="Search members" />
          </label>
          <div className="chips" role="group" aria-label="Sort members">
            {([['active', 'Most active'], ['popular', 'Most popular'], ['recent', 'Recent']] as const).map(([key, l]) => (
              <button key={key} className={'chip small-chip' + (mSort === key ? ' on' : '')} onClick={() => setMSort(key)}>{l}</button>
            ))}
          </div>
          <ul className="member-list">
            {peopleShown.map((m, i) => <MemberRow key={m.id} m={m} rank={i + 1} sort={mSort} on={following.has(m.id)} onFollow={() => follow(m.id)} />)}
            {people.length === 0 && <li className="small muted">No members match.</li>}
          </ul>
          {people.length > MEMBERS_SHOWN && (
            <button className="btn tertiary block small" onClick={() => setMAll(!mAll)}>{mAll ? 'Show fewer' : `Show all ${people.length} members`}</button>
          )}
        </aside>
      </div>
    </div>
  )
}

function MemberRow({ m, rank, sort, on, onFollow }: { m: Member; rank: number; sort: MemberSort; on: boolean; onFollow: () => void }) {
  const stat = sort === 'active' ? `${m.days} days this season · ${m.outingCount} outings` : sort === 'popular' ? `${k(m.followers)} followers` : `Shared ${ago(m.lastActive)}`
  return (
    <li className="member-row">
      <span className="rank xs muted">{rank}</span>
      <Link to={profileLink(m.id)} className="row" style={{ textDecoration: 'none', gap: 10, flex: 1, minWidth: 0 }}>
        <img className="avatar" src={m.avatar} alt="" />
        <div style={{ minWidth: 0 }}>
          <div className="small name"><b>{m.name}</b>{m.editor && <EditorBadge />}</div>
          <div className="xs muted ellipsis">{m.home} · {stat}</div>
        </div>
      </Link>
      <FollowBtn on={on} onClick={onFollow} small />
    </li>
  )
}

function FollowBtn({ on, onClick, small }: { on: boolean; onClick: () => void; small?: boolean }) {
  return <button className={'btn small follow-btn ' + (on ? 'tertiary' : 'dark') + (small ? ' xs-btn' : '')} aria-pressed={on} onClick={onClick}>{on ? 'Following' : 'Follow'}</button>
}
