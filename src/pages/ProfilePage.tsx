import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { GearCard, StayCard } from '../components/Bits'
import ResortMap from '../components/ResortMap'
import { Stay, alexStays, amenities, feed, jessStays, lockers, messages, outings, thread, users } from '../data'
import { useSession } from '../App'

type Tab = 'outings' | 'stays' | 'gear' | 'following' | 'messages'

export default function ProfilePage({ userId: fixed }: { userId?: string }) {
  const params = useParams()
  const userId = fixed ?? params.userId ?? 'alex'
  const isMe = userId === 'alex'
  const u = users[userId] ?? users.jess
  const nav = useNavigate()
  const base = isMe ? '/profile' : `/u/${userId}`
  const tab = (params.tab as Tab) ?? (isMe ? 'outings' : 'stays')
  const go = (t: Tab) => nav(`${base}/${t}`)
  const { requireMember } = useSession()
  const [following, setFollowing] = useState(false)
  const mainTab = tab === 'stays' ? 'outings' : tab

  const tabs: { id: Tab; label: string }[] = [
    { id: 'outings', label: 'Outings' },
    { id: 'gear', label: 'Gear Lockers' },
    { id: 'following', label: 'Following' },
    ...(isMe ? [{ id: 'messages' as Tab, label: 'Messages' }] : []),
  ]

  return (
    <div className={'profile-page' + (isMe ? '' : ' visitor')}>
      <aside className="card profile-card">
        <div className="top">
          <img className="avatar big" src={u.avatar} alt="" />
          {!isMe && <button className={'btn ' + (following ? 'tertiary' : 'primary')} onClick={() => requireMember('follow members') && setFollowing(!following)}>{following ? 'Following' : '+ Follow'}</button>}
        </div>
        <h1>{u.name}</h1>
        <div className="small muted">@{u.handle} · Home mountain: {u.home}</div>
        {isMe && <button className="link" style={{ alignSelf: 'flex-start' }}>Edit profile</button>}
        <div className="points-card" title="Points are earned for pins, outings, helpful tips and gear reviews">
          <span className="pts"><b>{(u.points ?? 0).toLocaleString()}</b> pts</span>
          <span className="xs muted">{isMe ? 'Earn points for pins, outings, helpful tips and gear reviews' : `${u.name.split(' ')[0]}'s community points`}</span>
        </div>
        <p className="small muted" style={{ lineHeight: 1.5 }}>{u.bio}</p>
        <div className="counts">
          <div><b>{u.following}</b><span>Following</span></div>
          <div><b>{u.followers.toLocaleString()}</b><span>Followers</span></div>
          <div><b>{u.days}</b><span>Days this season</span></div>
        </div>
        {!isMe && <button className="btn secondary block" onClick={() => requireMember('message members')}>Message</button>}
        <div className="eyebrow">Where I've been</div>
        <div className="chips">{u.places.map(p => <span key={p} className="chip">{p}</span>)}</div>
        <div className="chips"><span className="chip">✓ Verified</span><span className="chip">4 yrs</span><span className="chip">38 helpful tips</span></div>
      </aside>

      <section className="main-col">
        <div className="tabs">{tabs.map(t => <button key={t.id} className={mainTab === t.id ? 'on' : ''} onClick={() => go(t.id)}>{t.label}</button>)}</div>
        {mainTab === 'outings' && <OutingsTab userId={userId} isMe={isMe} stays={tab === 'stays'} onToggle={s => go(s ? 'stays' : 'outings')} />}
        {tab === 'gear' && <GearTab name={u.name.split(' ')[0]} isMe={isMe} />}
        {tab === 'following' && <FollowingTab />}
        {tab === 'messages' && isMe && <MessagesTab />}
      </section>

      <aside className="rail">
        {isMe ? (
          <>
            <h2>Feed</h2>
            <div className="chips"><span className="chip on">All</span><span className="chip">People</span><span className="chip">Places</span></div>
            {feed.map(f => (
              <div key={f.who + f.text} className="card feed-item">
                <div className="row" style={{ gap: 10 }}><img className="avatar" style={{ width: 32, height: 32 }} src={f.avatar} alt="" /><div><div className="small" style={{ fontWeight: 700 }}>{f.who}</div><div className="xs muted">{f.kind}</div></div></div>
                <div className="small">{f.text}</div>
                {f.img && <img className="img ph" src={f.img} alt="" />}
              </div>
            ))}
            <div className="prompt">Skied today? Post your day at Park City<Link to="/" className="btn primary small">+ Post your day</Link></div>
          </>
        ) : (
          <>
            <h2>{u.name.split(' ')[0]}'s stays on the map</h2>
            <div className="mini-map"><ResortMap style="topo" pins={[]} amenities={amenities.filter(a => ['Lodging', 'Town restaurants', 'Lodges', 'Restaurants'].includes(a.cat))} zoom={12} center={[40.664, -111.525]} /></div>
            <div className="row small" style={{ gap: 16 }}><span><b style={{ color: '#7B4CE0' }}>●</b> Lodging</span><span><b style={{ color: '#F2762E' }}>●</b> Restaurants</span></div>
            <Link to="/" className="btn secondary block">Open on full map →</Link>
            <div className="prompt">Stayed or ate somewhere at Park City? Add it to your Stays &amp; Eats.<button className="btn primary small" onClick={() => requireMember('add your stays')}>+ Add a stay</button></div>
          </>
        )}
      </aside>
    </div>
  )
}

function OutingsTab({ userId, isMe, stays, onToggle }: { userId: string; isMe: boolean; stays: boolean; onToggle: (s: boolean) => void }) {
  const list = outings.filter(o => o.user === userId)
  const myStays = isMe ? alexStays : jessStays
  const [kind, setKind] = useState<'All' | Stay['kind'] | 'Resorts' | 'Hotels' | 'Rentals' | 'Restaurants'>('All')
  const name = users[userId].name.split(' ')[0]
  const match = (s: Stay) => kind === 'All' || (kind === 'Resorts' && s.kind === 'Resort') || (kind === 'Hotels' && s.kind === 'Hotel') || (kind === 'Rentals' && s.kind === 'Rental') || (kind === 'Restaurants' && s.kind === 'Restaurant')
  const lodging = myStays.filter(s => s.kind !== 'Restaurant' && match(s))
  const food = myStays.filter(s => s.kind === 'Restaurant' && match(s))
  const count = (k: string) => myStays.filter(s => (k === 'Restaurants' ? s.kind === 'Restaurant' : s.kind + 's' === k)).length
  return (
    <>
      <div className="chips">
        <button className={'chip' + (!stays ? ' on' : '')} onClick={() => onToggle(false)}>Trips ({isMe ? 24 : 17})</button>
        <button className={'chip' + (stays ? ' on' : '')} onClick={() => onToggle(true)}>Stays &amp; Eats ({myStays.length})</button>
      </div>
      {!stays ? (
        <>
          {list.filter(o => o.upcoming).map(o => (
            <Link key={o.id} to={`/outing/${o.id}`} className="card upcoming" style={{ textDecoration: 'none' }}>
              <img className="img" src={o.cover} alt="" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div className="eyebrow">📌 Upcoming trip</div>
                <b style={{ fontSize: 18 }}>Park City · Jan 9–11, 2027</b>
                <div className="small muted">{o.pass} covered · {o.friends} friends going · forecast 6 in</div>
                <div className="row" style={{ gap: 8 }}><span className="btn primary small">Open group chat</span><span className="btn tertiary small">Invite friends</span></div>
              </div>
            </Link>
          ))}
          {isMe && <div className="card drafts"><div><b>2 drafts</b><div className="small muted">Finish your post from Saturday at Park City</div></div><div className="spacer" /><button className="btn secondary small">Continue</button></div>}
          <div className="grid">
            {list.filter(o => !o.upcoming).map(o => (
              <Link key={o.id} to={`/outing/${o.id}`} className="card outing-card">
                <img className="img" src={o.cover} alt="" />
                <h3>{o.title}</h3>
                <div className="xs muted">{o.place} · {o.dates}</div>
                <div className="chips"><span className="chip" style={{ fontSize: 12 }}>{o.pass}</span><span className="chip" style={{ fontSize: 12 }}>{o.photos.length} photos</span><span className="chip" style={{ fontSize: 12 }}>{o.tips} tips</span></div>
              </Link>
            ))}
          </div>
        </>
      ) : (
        <>
          <p className="small muted">Where {isMe ? 'you have' : name + ' has'} stayed and eaten, with short reviews. Tap one to open the outing it belongs to.</p>
          <div className="chips scroll">
            {(['All', 'Resorts', 'Hotels', 'Rentals', 'Restaurants'] as const).map(k => <button key={k} className={'chip' + (kind === k ? ' on' : '')} onClick={() => setKind(k)}>{k} ({k === 'All' ? myStays.length : count(k)})</button>)}
          </div>
          {lodging.length > 0 && <><div className="section-head"><h2>Lodging · {lodging.length}</h2></div><div className="grid">{lodging.map(s => <StayCard key={s.id} s={s} />)}</div></>}
          {food.length > 0 && <><div className="section-head"><h2>Restaurants · {food.length}</h2></div><div className="grid">{food.map(s => <StayCard key={s.id} s={s} />)}</div></>}
        </>
      )}
    </>
  )
}

function GearTab({ name, isMe }: { name: string; isMe: boolean }) {
  const sports = Object.keys(lockers)
  const [sport, setSport] = useState(sports[0])
  return (
    <>
      <div className="chips">
        {sports.map(s => <button key={s} className={'chip' + (sport === s ? ' on' : '')} onClick={() => setSport(s)}>{s} ({lockers[s].length})</button>)}
        {isMe && <button className="chip">+ New locker</button>}
      </div>
      <p className="small muted">{sport} locker · gear {name} uses, with {isMe ? 'your' : 'their'} rating out of 5. Each item links to a shop.</p>
      <div className="grid three">
        {lockers[sport].map(g => <GearCard key={g.name} g={g} />)}
        {isMe && <button className="add-gear"><span style={{ fontSize: 24 }}>+</span>Add gear</button>}
      </div>
    </>
  )
}

function FollowingTab() {
  const [list, setList] = useState<'people' | 'places'>('people')
  const people = ['jess', 'sam', 'maya', 'lee', 'nia'].map(id => users[id])
  const places = [
    { name: 'Park City Mountain', meta: 'Utah · 12 new pins today', img: 'img/ski-base-village.jpg' },
    { name: 'Deer Valley', meta: 'Utah · tickets drop Jan 14', img: 'img/ski-corduroy-sunrise.jpg' },
    { name: 'Alta', meta: 'Utah · 14 in new snow', img: 'img/ski-trees-storm.jpg' },
    { name: 'Jackson Hole', meta: 'Wyoming', img: 'img/ski-powder-bowl.jpg' },
  ]
  return (
    <>
      <div className="chips">
        <button className={'chip' + (list === 'people' ? ' on' : '')} onClick={() => setList('people')}>People ({people.length})</button>
        <button className={'chip' + (list === 'places' ? ' on' : '')} onClick={() => setList('places')}>Places ({places.length})</button>
      </div>
      <div className="card" style={{ overflow: 'hidden' }}>
        {list === 'people' ? people.map(p => (
          <div key={p.id} className="follow-row" style={{ borderBottom: '1px solid var(--border)' }}>
            <Link to={`/u/${p.id}`}><img className="avatar" src={p.avatar} alt="" /></Link>
            <div><b>{p.name}</b><div className="xs muted">{p.pass} · {p.home}</div></div>
            <div className="spacer" /><button className="btn tertiary small">Following</button>
          </div>
        )) : places.map(p => (
          <div key={p.name} className="follow-row" style={{ borderBottom: '1px solid var(--border)' }}>
            <img className="avatar" src={p.img} alt="" style={{ borderRadius: 10 }} />
            <div><b>{p.name}</b><div className="xs muted">{p.meta}</div></div>
            <div className="spacer" /><button className="btn tertiary small">Following</button>
          </div>
        ))}
      </div>
    </>
  )
}

function MessagesTab() {
  const [open, setOpen] = useState('g1')
  const [draft, setDraft] = useState('')
  const [extra, setExtra] = useState<string[]>([])
  return (
    <div className="card" style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 260px) minmax(0, 1fr)', overflow: 'hidden', minHeight: 420 }}>
      <div className="msg-list" style={{ borderRight: '1px solid var(--border)' }}>
        {messages.map(m => (
          <div key={m.id} className="msg" style={{ background: open === m.id ? 'var(--secondary)' : undefined }} onClick={() => setOpen(m.id)}>
            <div className="stack">{m.avatars.slice(0, 2).map(a => <img key={a} className="avatar" src={a} alt="" />)}</div>
            <div style={{ minWidth: 0 }}><div className="small" style={{ fontWeight: 700 }}>{m.name}</div><div className="xs muted" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{m.last}</div></div>
            <div className="spacer" />{m.unread > 0 && <span className="badge">{m.unread}</span>}
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: 14, borderBottom: '1px solid var(--border)', fontWeight: 700 }}>{messages.find(m => m.id === open)?.name} <span className="xs muted">· Park City trip Jan 9–11</span></div>
        <div className="chat" style={{ flex: 1 }}>
          {thread.map((t, i) => <div key={i} className={'bubble' + (t.from === 'alex' ? ' me' : '')}>{t.from !== 'alex' && <div className="xs" style={{ fontWeight: 700 }}>{users[t.from].name.split(' ')[0]}</div>}{t.text}</div>)}
          {extra.map((t, i) => <div key={'x' + i} className="bubble me">{t}</div>)}
        </div>
        <form className="row" style={{ padding: 12, gap: 8 }} onSubmit={e => { e.preventDefault(); if (draft) { setExtra([...extra, draft]); setDraft('') } }}>
          <input className="input" placeholder="Message the crew" value={draft} onChange={e => setDraft(e.target.value)} />
          <button className="btn primary small">Send</button>
        </form>
      </div>
    </div>
  )
}
