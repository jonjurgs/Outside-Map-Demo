import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import ResortMap from '../components/ResortMap'
import { StayCard } from '../components/Bits'
import { alexStays, jessStays, outings, pins, users, ticketPrice } from '../data'
import { useSession } from '../App'

const TABS = ['Photos', 'Day by day', 'Lodging', 'Food', 'Parking', 'Activities', 'Gear used', 'Pass & tickets'] as const
type Tab = typeof TABS[number]

export default function OutingPage() {
  const { id } = useParams()
  const o = outings.find(x => x.id === id) ?? outings[0]
  const u = users[o.user]
  const [tab, setTab] = useState<Tab>('Photos')
  const { requireMember } = useSession()
  const [used, setUsed] = useState(false)
  const outingPins = pins.filter(p => p.outing === o.id)
  const stays = (o.user === 'jess' ? jessStays : alexStays)
  const lodging = stays.filter(s => s.kind !== 'Restaurant')
  const food = stays.filter(s => s.kind === 'Restaurant')
  const captions = ['First chair, empty groomers', 'Trees off Jupiter held the snow', 'Crew on the lift', 'Sunrise laps', 'Summit selfie', 'Après at the base']

  return (
    <div className="outing-page">
      <section style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
        <Link to="/" className="small" style={{ fontWeight: 600 }}>← Back to the map</Link>
        <img className="outing-hero" src={o.cover} alt="" />
        <div className="outing-head">
          <div>
            <h1>{o.title}</h1>
            <div className="muted">{o.place} · {o.dates}</div>
          </div>
          <div className="spacer" />
          <button className="btn primary" onClick={() => requireMember('use this trip') && setUsed(true)}>{used ? '✓ Added to your trips' : '+ Use this trip'}</button>
        </div>
        <Link to={o.user === 'alex' ? '/profile' : `/u/${o.user}`} className="row" style={{ textDecoration: 'none' }}>
          <img className="avatar" src={u.avatar} alt="" />
          <div><b>{u.name}</b><div className="xs muted">{o.pass} · {o.photos.length} photos · {o.tips} tips</div></div>
        </Link>
        <div className="chips scroll">{TABS.map(t => <button key={t} className={'chip' + (tab === t ? ' on' : '')} onClick={() => setTab(t)}>{t}</button>)}</div>

        {tab === 'Photos' && (
          <div className="photo-grid">
            {o.photos.map((p, i) => <figure key={p + i}><img className="img" src={p} alt="" /><figcaption>{captions[i % captions.length]}</figcaption></figure>)}
          </div>
        )}
        {tab === 'Day by day' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {['Day 1 · Arrive, groomers on the Park City side, dinner on Main Street', 'Day 2 · Powder morning off Jupiter, lunch at Mid-Mountain Lodge, après at the base', 'Day 3 · Canyons side, Red Pine Lodge, fly home'].map(d => {
              const [h, b] = d.split(' · ')
              return <div key={d} className="day"><b>{h}</b><span className="small muted">{b}</span></div>
            })}
          </div>
        )}
        {tab === 'Lodging' && <div className="grid">{lodging.map(s => <StayCard key={s.id} s={s} />)}</div>}
        {tab === 'Food' && <div className="grid">{food.map(s => <StayCard key={s.id} s={s} />)}</div>}
        {tab === 'Parking' && <div className="card" style={{ padding: 16 }}><b>Mountain Village lots</b><p className="small muted">Free before 8am on weekdays. Weekends need a reservation. Canyons side has more room until 9.</p></div>}
        {tab === 'Activities' && <div className="card" style={{ padding: 16 }}><b>Olympic Park bobsled</b><p className="small muted">Winter rides, book a week ahead. Snowshoe tours run daily from the base.</p></div>}
        {tab === 'Gear used' && (
          <div className="card" style={{ padding: 16 }}>
            {(outingPins[0]?.gear.length ? outingPins[0].gear : [{ item: 'Skis: Rossignol Sender 104 Ti', kind: 'skis' }]).map(g => <div key={g.item} className="gear-line"><span>{g.item}</span><a className="shop" href="#" onClick={e => e.preventDefault()}>Shop →</a></div>)}
          </div>
        )}
        {tab === 'Pass & tickets' && (
          <div className="card" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 6 }}>
            <b>{o.pass}</b>
            <span className="small muted">{o.pass === 'Day ticket' ? `Bought day tickets online · $${ticketPrice(new Date(2027, 0, 9))} at the window` : 'Unlimited days at Park City. Check holiday blackout dates on Epic Local.'}</span>
          </div>
        )}
      </section>

      <aside className="rail">
        <h2>On the map</h2>
        <div className="mini-map"><ResortMap style="topo" pins={outingPins} amenities={[]} zoom={13} center={outingPins[0] ? [outingPins[0].lat, outingPins[0].lng] : [40.651, -111.508]} /></div>
        <Link to="/" className="btn secondary block">Open full map →</Link>
        <div className="prompt">Skied this trip too? Add your photos and tips.<button className="btn primary small" onClick={() => requireMember('add to this outing')}>⛷ I was here</button></div>
      </aside>
    </div>
  )
}
