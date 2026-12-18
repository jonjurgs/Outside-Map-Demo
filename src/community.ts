// Sample data for the Community landing page (demo only, hand-written).
import { outings, users } from './data'

// Outings shown in the "Featured member outings" row, in order
export const featuredOutings = ['e1', 'c1', 'j1', 'c2']

// Minutes since each member last shared something (drives "Most recent" in the members column)
export const lastActive: Record<string, number> = {
  omar: 25, rosa: 70, ben: 180, kai: 600, jess: 1500, jamie: 2900, sam: 4300, maya: 5800, lee: 7300, tess: 9000, nia: 13000, dan: 16000,
}

export const popularPlaces = ['Park City', 'Jackson Hole', 'Mammoth', 'Vail', 'Alta', 'Big Sky']

export const communityOutings = outings.filter(o => o.user !== 'alex' && o.likes !== undefined)

export const members = Object.values(users)
  .filter(u => u.id !== 'alex')
  .map(u => ({ ...u, outingCount: outings.filter(o => o.user === u.id).length, lastActive: lastActive[u.id] ?? 20000 }))

export type Member = typeof members[number]

export const ago = (min: number) => min < 60 ? `${min}m ago` : min < 1440 ? `${Math.round(min / 60)}h ago` : `${Math.round(min / 1440)}d ago`
export const postedLabel = (d: number) => d === 0 ? 'Today' : d === 1 ? 'Yesterday' : `${d} days ago`
export const k = (n: number) => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n)
