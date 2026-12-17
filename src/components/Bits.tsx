import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Pin, users, Stay, GearItem } from '../data'
import { useSession } from '../App'

export function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map(i => <span key={i} className={i <= value ? '' : 'off'}>★</span>)}
    </span>
  )
}

export function EditorBadge() {
  return <span className="editor-badge" title="Outside editor"><svg viewBox="0 0 24 24" width="12" height="12" aria-hidden="true"><path d="M12 2l2.6 2.2 3.4-.4.9 3.3 3 1.7-1.4 3.2 1.4 3.2-3 1.7-.9 3.3-3.4-.4L12 22l-2.6-2.2-3.4.4-.9-3.3-3-1.7L3.5 12 2.1 8.8l3-1.7.9-3.3 3.4.4z" fill="currentColor"/></svg>Editor</span>
}

export function PinCard({ pin, selected, onSelect }: { pin: Pin; selected?: boolean; onSelect?: () => void }) {
  const u = users[pin.user]
  const { requireMember, liked, toggleLike } = useSession()
  const isLiked = liked.has(pin.id)
  const [pop, setPop] = useState(false)
  const one = pin.photos.length === 1
  return (
    <article className={'card pin-card' + (selected ? ' selected' : '') + (u.editor ? ' editor' : '')} data-pin={pin.id} onClick={onSelect}>
      <div className={'row' + (u.editor ? ' editor-head' : '')}>
        <img className="avatar" src={u.avatar} alt="" />
        <div>
          <div style={{ fontWeight: 600, fontSize: 15 }}>{u.name}{u.editor && <EditorBadge />}</div>
          <div className="xs muted">{u.pass} · {pin.when}</div>
        </div>
      </div>
      <h3>{pin.title}</h3>
      <div className={'media' + (one ? ' one' : '')}>
        {pin.photos.slice(0, 2).map(p => <img key={p} className="img" src={p} alt="" />)}
      </div>
      <p className="small muted tip">{pin.tip}</p>
      <div className="actions" onClick={e => e.stopPropagation()}>
        <button className={'like' + (isLiked ? ' on' : '') + (pop ? ' pop' : '')} aria-pressed={isLiked} aria-label={isLiked ? 'Unlike' : 'Like'}
          onClick={() => { toggleLike(pin.id); setPop(true); setTimeout(() => setPop(false), 300) }}>
          <span className="heart">{isLiked ? '♥' : '♡'}</span> {pin.likes + (isLiked ? 1 : 0)}
        </button>
        <button onClick={() => requireMember('save tips to your trip')}>+ Use this</button>
        <button onClick={() => requireMember('share pins')}>↗ Share</button>
      </div>
    </article>
  )
}

const kindColor: Record<string, string> = { Resort: '#7B4CE0', Hotel: '#7B4CE0', Rental: '#7B4CE0', Restaurant: '#F2762E' }

export function StayCard({ s }: { s: Stay }) {
  return (
    <article className="card stay-card">
      <img className="img" src={s.img} alt="" />
      <div className="type-tag"><i style={{ background: kindColor[s.kind] }} />{s.kind.toUpperCase()}</div>
      <h3>{s.name}</h3>
      <div className="xs muted">{s.meta}</div>
      <div className="xs" style={{ fontWeight: 600 }}>{s.good ? '👍' : '👎'} {s.verdict}</div>
      <div className="xs">{s.note}</div>
      <Link to={`/outing/${s.outing}`} className="btn tertiary small block" style={{ marginTop: 6 }}>Open outing →</Link>
    </article>
  )
}

export function GearCard({ g, small }: { g: GearItem; small?: boolean }) {
  return (
    <article className={'card gear-card' + (small ? ' small' : '')}>
      <img className="img" src={g.img} alt="" />
      <div className="eyebrow">{g.cat}</div>
      <h3>{g.name}</h3>
      <div className="row" style={{ gap: 6 }}><Stars value={g.rating} /><span className="xs" style={{ fontWeight: 600 }}>{g.rating.toFixed(1)} / 5</span></div>
      <a className="shop" href="#" onClick={e => e.preventDefault()}>Shop this item →</a>
    </article>
  )
}
