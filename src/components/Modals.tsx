import { ReactNode, useMemo, useState } from 'react'
import { Amenity, PlaceDetail, placeDetails, ticketPrice } from '../data'

export function Modal({ children, onClose, wide }: { children: ReactNode; onClose: () => void; wide?: boolean }) {
  return (
    <div className="modal-bg" onClick={onClose}>
      <div className={'modal' + (wide ? ' wide' : '')} onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="close-x" aria-label="Close" onClick={onClose}>✕</button>
        {children}
      </div>
    </div>
  )
}

export function JoinModal({ why, onClose, onJoin }: { why: string; onClose: () => void; onJoin: () => void }) {
  return (
    <Modal onClose={onClose}>
      <img className="join-hero" src="img/ski-friends-summit.jpg" alt="" />
      <h2>Join Outside to {why}</h2>
      <p className="muted small">It's free. Members drop pins, save tips to their trips and follow people and places.</p>
      <div className="perk"><b>1</b>Share photos and tips from your day</div>
      <div className="perk"><b>2</b>Plan trips with friends, lodging and lift tickets in one place</div>
      <div className="perk"><b>3</b>Keep a gear locker for every sport</div>
      <input className="input" placeholder="Email address" />
      <button className="btn primary block" onClick={onJoin}>Join Now</button>
      <p className="xs muted" style={{ textAlign: 'center' }}>Already a member? <button className="link" onClick={onJoin}>Sign in</button></p>
    </Modal>
  )
}

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

export function LiftTicketsModal({ onClose }: { onClose: () => void }) {
  const today = new Date()
  today.setHours(0, 0, 0, 0)
  const [month, setMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1))
  const [sel, setSel] = useState<Date>(today)
  const [qty, setQty] = useState(2)
  const days = useMemo(() => {
    const first = new Date(month)
    const out: (Date | null)[] = Array(first.getDay()).fill(null)
    const n = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate()
    for (let d = 1; d <= n; d++) out.push(new Date(month.getFullYear(), month.getMonth(), d))
    return out
  }, [month])
  const price = ticketPrice(sel)
  const online = Math.round(price * 0.82)
  return (
    <Modal onClose={onClose} wide>
      <h2>Lift tickets by date</h2>
      <p className="small muted">Park City Mountain · 1-day adult ticket. Pick a date to see the price.</p>
      <div className="cal-head">
        <button className="chip" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))} disabled={month <= new Date(today.getFullYear(), today.getMonth(), 1)}>‹</button>
        <b>{MONTHS[month.getMonth()]} {month.getFullYear()}</b>
        <button className="chip" onClick={() => setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))}>›</button>
      </div>
      <div className="cal">
        {DOW.map(d => <div key={d} className="dow">{d}</div>)}
        {days.map((d, i) => d ? (
          <button key={i} disabled={d < today} className={(d.getTime() === sel.getTime() ? 'sel ' : '') + (ticketPrice(d) >= 289 ? 'peak' : '')} onClick={() => setSel(d)}>
            {d.getDate()}<span>${ticketPrice(d)}</span>
          </button>
        ) : <div key={i} />)}
      </div>
      <div className="price-box">
        <div>
          <div className="eyebrow">{DOW[sel.getDay()]}, {MONTHS[sel.getMonth()].slice(0, 3)} {sel.getDate()}</div>
          <b>${price}</b> <span className="small muted">at the window</span>
          <div className="small" style={{ fontWeight: 600, color: '#1E9E5A' }}>${online} online, 7+ days ahead</div>
        </div>
        <div className="spacer" />
        <div className="row" style={{ gap: 8 }}>
          <button className="chip" onClick={() => setQty(Math.max(1, qty - 1))}>−</button>
          <b style={{ fontSize: 18 }}>{qty}</b>
          <button className="chip" onClick={() => setQty(qty + 1)}>+</button>
        </div>
      </div>
      <div className="row">
        <span className="small"><b>{qty} × ${online}</b> = ${qty * online}</span>
        <div className="spacer" />
        <button className="btn primary">Buy at parkcitymountain.com ↗</button>
      </div>
      <p className="xs muted">Epic Pass holders ski free. Demo prices: the live product pulls prices from Park City.</p>
    </Modal>
  )
}

export function DropPinModal({ onClose, onPost }: { onClose: () => void; onPost: (title: string, tip: string) => void }) {
  const [title, setTitle] = useState('')
  const [tip, setTip] = useState('')
  return (
    <Modal onClose={onClose}>
      <h2>Drop a pin</h2>
      <p className="small muted">Your pin goes where the map is centered. Drag the map to move it. Pins stay up for the season.</p>
      <div className="row" style={{ gap: 8 }}>
        <img className="img" src="img/ski-powder-bowl.jpg" alt="" style={{ height: 90, width: 120 }} />
        <button className="add-gear" style={{ minHeight: 90, width: 120, fontSize: 13 }}>+ Photos / video</button>
      </div>
      <input className="input" placeholder="Title, e.g. Powder stash off Jupiter" value={title} onChange={e => setTitle(e.target.value)} />
      <textarea className="input" placeholder="Your tip for other skiers and riders" value={tip} onChange={e => setTip(e.target.value)} />
      <div className="chips">
        <span className="chip on">Epic Pass</span><span className="chip">Day ticket</span><span className="chip">+ Gear used</span>
      </div>
      <button className="btn primary block" disabled={!title} onClick={() => onPost(title, tip)}>Post pin</button>
    </Modal>
  )
}

export function BookModal({ place, detail, onClose, onDone }: { place: Amenity; detail?: PlaceDetail; onClose: () => void; onDone: (msg: string) => void }) {
  const d = detail ?? placeDetails[place.id]
  const lodging = place.cat === 'Lodging'
  const [date, setDate] = useState('2027-01-09')
  const [nights, setNights] = useState(2)
  const [guests, setGuests] = useState(2)
  const [time, setTime] = useState('7:00 PM')
  return (
    <Modal onClose={onClose}>
      <h2>{d.cta}</h2>
      <p className="small muted">{place.name} · {d.price}</p>
      <label className="field"><span>{lodging ? 'Check-in' : 'Date'}</span><input type="date" value={date} onChange={e => setDate(e.target.value)} /></label>
      {lodging
        ? <label className="field"><span>Nights</span><input type="number" min={1} max={14} value={nights} onChange={e => setNights(+e.target.value)} /></label>
        : <label className="field"><span>Time</span><select value={time} onChange={e => setTime(e.target.value)}>{['5:30 PM', '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM'].map(t => <option key={t}>{t}</option>)}</select></label>}
      <label className="field"><span>{lodging ? 'Guests' : 'Party size'}</span><input type="number" min={1} max={12} value={guests} onChange={e => setGuests(+e.target.value)} /></label>
      <button className="btn primary block" onClick={() => onDone(`Demo: this would continue to ${d.partner} to finish booking.`)}>Continue to book</button>
      <p className="xs muted" style={{ textAlign: 'center' }}>Demo only. No booking is made.</p>
    </Modal>
  )
}
