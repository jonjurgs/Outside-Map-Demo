// Sample data for the Gear landing page (demo only, hand-written). Prices and ratings are made up.
export type Activity = 'Skiing' | 'Snowboarding' | 'Mountain Biking' | 'Cycling' | 'Hiking'
export const activities: Activity[] = ['Skiing', 'Snowboarding', 'Mountain Biking', 'Cycling', 'Hiking']

export type Product = {
  id: string; brand: string; name: string; cat: string; acts: Activity[]; img: string
  price: number; rating: number; reviews: number
  owners: number // members who have it in a gear locker (drives "Most popular")
  addedDaysAgo: number // days since members started reviewing it (drives "Most recent")
  tip?: { user: string; text: string }
  blurb?: string
}

const g = (f: string) => `img/gear-${f}.jpg`
const S: Activity[] = ['Skiing'], SB: Activity[] = ['Snowboarding'], SN: Activity[] = ['Skiing', 'Snowboarding']

export const products: Product[] = [
  // Skiing
  { id: 'g1', brand: 'Rossignol', name: 'Sender 104 Ti', cat: 'Skis', acts: S, img: g('skis'), price: 799, rating: 4.7, reviews: 412, owners: 1840, addedDaysAgo: 30, tip: { user: 'alex', text: 'Floats in the trees off Jupiter and still holds an edge on groomers.' }, blurb: 'A do-it-all freeride ski that loves soft snow.' },
  { id: 'g2', brand: 'Tecnica', name: 'Cochise 120', cat: 'Boots', acts: S, img: g('boots'), price: 749, rating: 4.8, reviews: 528, owners: 1620, addedDaysAgo: 45, tip: { user: 'lee', text: 'Walk mode makes the hike to the ridge easy. Get them heat-molded.' }, blurb: 'Hike-and-ride boot with a stiff, precise flex.' },
  { id: 'g3', brand: 'Smith', name: '4D MAG Goggles', cat: 'Goggles', acts: SN, img: g('goggles'), price: 330, rating: 4.9, reviews: 1204, owners: 2410, addedDaysAgo: 60, tip: { user: 'jess', text: 'The lens swap takes five seconds on the chairlift. Flat light is no problem.' }, blurb: 'Wide view and quick-change lenses for every kind of light.' },
  { id: 'g4', brand: 'Smith', name: 'Mission MIPS Helmet', cat: 'Helmets', acts: SN, img: g('helmet'), price: 150, rating: 4.7, reviews: 860, owners: 1980, addedDaysAgo: 50 },
  { id: 'g5', brand: 'Marker', name: 'Griffon 13', cat: 'Bindings', acts: S, img: g('bindings'), price: 300, rating: 4.4, reviews: 233, owners: 760, addedDaysAgo: 70 },
  { id: 'g6', brand: 'Patagonia', name: 'Powder Town Jacket', cat: 'Jackets', acts: SN, img: g('jacket'), price: 399, rating: 4.6, reviews: 371, owners: 1150, addedDaysAgo: 12 },
  { id: 'g7', brand: 'Black Diamond', name: 'Carbon Compactor Poles', cat: 'Poles', acts: S, img: g('poles'), price: 160, rating: 4.5, reviews: 144, owners: 540, addedDaysAgo: 4 },
  { id: 'g8', brand: 'Hestra', name: 'Army Leather Heli Gloves', cat: 'Gloves', acts: SN, img: g('gloves'), price: 160, rating: 4.8, reviews: 690, owners: 1310, addedDaysAgo: 9, tip: { user: 'kai', text: 'Warm enough for the tram at 8am, tough enough for a season of rope tows.' } },
  { id: 'g9', brand: 'Mammut', name: 'Pro 35 Avalanche Pack', cat: 'Packs', acts: ['Skiing', 'Snowboarding', 'Hiking'], img: g('pack'), price: 220, rating: 4.6, reviews: 98, owners: 410, addedDaysAgo: 2, blurb: 'Dedicated pocket for shovel and probe, room for a lunch.' },
  { id: 'g10', brand: 'Smartwool', name: 'Classic Thermal Merino Crew', cat: 'Base layers', acts: ['Skiing', 'Snowboarding', 'Hiking'], img: g('baselayer'), price: 110, rating: 4.7, reviews: 932, owners: 1420, addedDaysAgo: 20 },
  { id: 'g11', brand: 'Blizzard', name: 'Black Pearl 88', cat: 'Skis', acts: S, img: g('skis'), price: 699, rating: 4.7, reviews: 640, owners: 1270, addedDaysAgo: 6, tip: { user: 'jamie', text: 'Our top all-mountain pick for women this season. Easy to turn, hard to outski.' } },
  { id: 'g12', brand: 'Völkl', name: 'Mantra 102', cat: 'Skis', acts: S, img: g('skis'), price: 899, rating: 4.6, reviews: 301, owners: 880, addedDaysAgo: 15 },
  { id: 'g13', brand: 'Atomic', name: 'Bent 90', cat: 'Skis', acts: S, img: g('skis'), price: 649, rating: 4.5, reviews: 188, owners: 620, addedDaysAgo: 1 },
  { id: 'g14', brand: 'Salomon', name: 'S/Pro Alpha 120', cat: 'Boots', acts: S, img: g('boots'), price: 699, rating: 4.6, reviews: 257, owners: 590, addedDaysAgo: 3 },
  { id: 'g15', brand: 'Oakley', name: 'Flight Deck L', cat: 'Goggles', acts: SN, img: g('goggles'), price: 236, rating: 4.6, reviews: 788, owners: 1090, addedDaysAgo: 35 },
  { id: 'g16', brand: 'Arc\'teryx', name: 'Sabre Insulated Jacket', cat: 'Jackets', acts: SN, img: g('jacket'), price: 750, rating: 4.8, reviews: 212, owners: 640, addedDaysAgo: 5 },
  // Snowboarding
  { id: 'g20', brand: 'Burton', name: 'Custom 158', cat: 'Snowboards', acts: SB, img: g('snowboard'), price: 659, rating: 4.8, reviews: 1022, owners: 1510, addedDaysAgo: 40, tip: { user: 'sam', text: 'Twenty years of the same board for a reason. Pops off every side hit in the park.' }, blurb: 'The classic all-mountain board, now lighter.' },
  { id: 'g21', brand: 'Burton', name: 'Photon BOA Boots', cat: 'Boots', acts: SB, img: g('sb-boots'), price: 499, rating: 4.7, reviews: 640, owners: 980, addedDaysAgo: 8, tip: { user: 'sam', text: 'Dial in, ride, dial out. No more frozen laces on the lift.' } },
  { id: 'g22', brand: 'Jones', name: 'Mountain Twin', cat: 'Snowboards', acts: SB, img: g('snowboard'), price: 599, rating: 4.7, reviews: 344, owners: 720, addedDaysAgo: 3 },
  { id: 'g23', brand: 'Union', name: 'Force Bindings', cat: 'Bindings', acts: SB, img: g('bindings'), price: 280, rating: 4.6, reviews: 512, owners: 860, addedDaysAgo: 25 },
  { id: 'g24', brand: 'Capita', name: 'Defenders of Awesome', cat: 'Snowboards', acts: SB, img: g('snowboard'), price: 549, rating: 4.6, reviews: 290, owners: 530, addedDaysAgo: 10 },
  // Mountain biking
  { id: 'g30', brand: 'Santa Cruz', name: 'Hightower C', cat: 'Bikes', acts: ['Mountain Biking'], img: g('mtb'), price: 6299, rating: 4.8, reviews: 210, owners: 640, addedDaysAgo: 14, tip: { user: 'alex', text: 'Climbs Mid Mountain Trail like a cross-country bike and rips the descent.' }, blurb: 'Long-travel trail bike that climbs better than it should.' },
  { id: 'g31', brand: 'Smith', name: 'Mainline MIPS Helmet', cat: 'Helmets', acts: ['Mountain Biking'], img: g('helmet'), price: 250, rating: 4.6, reviews: 185, owners: 410, addedDaysAgo: 22 },
  { id: 'g32', brand: 'Patagonia', name: 'Dirt Roamer Jacket', cat: 'Jackets', acts: ['Mountain Biking', 'Hiking'], img: g('jacket'), price: 199, rating: 4.4, reviews: 96, owners: 220, addedDaysAgo: 30 },
  { id: 'g33', brand: 'Evoc', name: 'Hip Pack Pro 3L', cat: 'Packs', acts: ['Mountain Biking'], img: g('pack'), price: 120, rating: 4.5, reviews: 140, owners: 300, addedDaysAgo: 4 },
  { id: 'g34', brand: 'Yeti', name: 'SB140', cat: 'Bikes', acts: ['Mountain Biking'], img: g('mtb'), price: 5900, rating: 4.7, reviews: 133, owners: 380, addedDaysAgo: 2 },
  // Cycling
  { id: 'g40', brand: 'Specialized', name: 'Tarmac SL8', cat: 'Bikes', acts: ['Cycling'], img: g('roadbike'), price: 6500, rating: 4.9, reviews: 260, owners: 520, addedDaysAgo: 18, tip: { user: 'ben', text: 'Light enough for Vail Pass, stiff enough for the sprint into town.' }, blurb: 'A race bike that is still comfortable on long days.' },
  { id: 'g41', brand: 'Kask', name: 'Protone Icon Helmet', cat: 'Helmets', acts: ['Cycling'], img: g('bike-helmet'), price: 300, rating: 4.7, reviews: 170, owners: 360, addedDaysAgo: 6 },
  { id: 'g42', brand: 'Canyon', name: 'Ultimate CF SL', cat: 'Bikes', acts: ['Cycling'], img: g('roadbike'), price: 3499, rating: 4.7, reviews: 310, owners: 450, addedDaysAgo: 1 },
  { id: 'g43', brand: 'POC', name: 'Ventral Air MIPS', cat: 'Helmets', acts: ['Cycling'], img: g('bike-helmet'), price: 275, rating: 4.6, reviews: 122, owners: 240, addedDaysAgo: 12 },
  { id: 'g44', brand: 'Smartwool', name: 'Merino Long Sleeve Jersey', cat: 'Base layers', acts: ['Cycling'], img: g('baselayer'), price: 120, rating: 4.4, reviews: 80, owners: 150, addedDaysAgo: 9 },
  // Hiking
  { id: 'g50', brand: 'Osprey', name: 'Talon 33', cat: 'Packs', acts: ['Hiking'], img: g('pack'), price: 180, rating: 4.8, reviews: 1420, owners: 990, addedDaysAgo: 28, tip: { user: 'tess', text: 'Carried it up Lone Peak twice. Hip pockets fit a phone and two bars.' }, blurb: 'A light day pack that carries like a bigger one.' },
  { id: 'g51', brand: 'Black Diamond', name: 'Trail Ergo Cork Poles', cat: 'Poles', acts: ['Hiking'], img: g('poles'), price: 150, rating: 4.6, reviews: 610, owners: 540, addedDaysAgo: 7 },
  { id: 'g52', brand: 'Patagonia', name: 'Torrentshell 3L', cat: 'Jackets', acts: ['Hiking'], img: g('jacket'), price: 179, rating: 4.5, reviews: 880, owners: 760, addedDaysAgo: 16 },
]

// Featured picks per activity, in order
export const featuredGear: Record<Activity, string[]> = {
  Skiing: ['g1', 'g3', 'g11', 'g8'],
  Snowboarding: ['g20', 'g21', 'g3', 'g8'],
  'Mountain Biking': ['g30', 'g34', 'g31'],
  Cycling: ['g40', 'g42', 'g41'],
  Hiking: ['g50', 'g9', 'g10'],
}

export const activityBlurb: Record<Activity, string> = {
  Skiing: 'Skis, boots and layers that members actually ski on, rated after real days on the hill.',
  Snowboarding: 'Boards, boots and bindings members ride, from park laps to pow days.',
  'Mountain Biking': 'Trail bikes, helmets and packs members ride on their local trails.',
  Cycling: 'Road bikes and kit members trust on long climbs and fast group rides.',
  Hiking: 'Packs, poles and shells members carry on day hikes and summit pushes.',
}
