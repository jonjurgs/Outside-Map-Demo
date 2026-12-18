// Demo content for the Park City pilot. Everything here is sample data.

export type User = {
  id: string
  name: string
  handle: string
  avatar: string
  pass: string
  home: string
  bio: string
  following: number
  followers: number
  days: number
  places: string[]
  points?: number // community points: earned for pins, outings, helpful tips and reviews
  editor?: boolean // Outside editor: EDITOR badge + yellow card header, pinned first in the tray
}

const av = (n: number) => `img/avatars/a${n}.jpg`
// Initials avatar for sample members without a photo
const initials = (name: string, bg: string) => 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="${bg}"/><text x="40" y="50" font-family="Arial,sans-serif" font-size="30" font-weight="700" fill="#fff" text-anchor="middle">${name.split(' ').map(w => w[0]).join('')}</text></svg>`)

export const users: Record<string, User> = {
  alex: { id: 'alex', name: 'Alex Robinson', handle: 'alexr', avatar: av(4), pass: 'Epic Pass', home: 'Park City', bio: 'Skier, occasional snowboarder, summer mountain biker. Always chasing first chair.', following: 128, followers: 342, days: 41, places: ['Park City', 'Deer Valley', 'Alta', 'Snowbird', 'Jackson Hole'], points: 1240 },
  jess: { id: 'jess', name: 'Jess Morgan', handle: 'jessm', avatar: av(6), pass: 'Epic Pass', home: 'Park City', bio: 'Ski trips with the family, always hunting the best après spot and a slopeside bed.', following: 211, followers: 1290, days: 33, places: ['Park City', 'Deer Valley', 'Vail', 'Whistler'], points: 2380 },
  sam: { id: 'sam', name: 'Sam Diaz', handle: 'samd', avatar: av(1), pass: 'Epic Pass', home: 'Salt Lake City', bio: 'Snowboarder. Park laps and pow days.', following: 87, followers: 156, days: 52, places: ['Park City', 'Brighton'], points: 1610 },
  maya: { id: 'maya', name: 'Maya Chen', handle: 'mayac', avatar: av(2), pass: 'Ikon Pass', home: 'Denver', bio: 'Tree skiing and good coffee.', following: 64, followers: 210, days: 28, places: ['Park City', 'Alta'], points: 920 },
  dan: { id: 'dan', name: 'Dan Brooks', handle: 'danb', avatar: av(3), pass: 'Day ticket', home: 'Chicago', bio: 'Once-a-year ski trip with the crew.', following: 40, followers: 38, days: 6, places: ['Park City'], points: 310 },
  lee: { id: 'lee', name: 'Lee Walsh', handle: 'leew', avatar: av(5), pass: 'Epic Pass', home: 'Park City', bio: 'Local. Groomers at 9, tram laps at Snowbird on weekends.', following: 300, followers: 820, days: 74, places: ['Park City', 'Snowbird'], points: 3150 },
  jamie: { id: 'jamie', name: 'Jamie Aranoff', handle: 'jamiea', avatar: 'img/avatars/editor-jamie.jpg', pass: 'SKI Magazine editor', home: 'Boulder', bio: 'Editor at SKI Magazine. Reviews resorts across the West, one first chair at a time.', following: 410, followers: 18400, days: 96, places: ['Park City', 'Deer Valley', 'Jackson Hole', 'Mammoth', 'Vail'], editor: true, points: 5420 },
  kai: { id: 'kai', name: 'Kai Nakamura', handle: 'kain', avatar: av(7), pass: 'Ikon Pass', home: 'Jackson, WY', bio: 'Tram laps, couloirs and long skin tracks.', following: 190, followers: 2140, days: 81, places: ['Jackson Hole', 'Grand Targhee', 'Big Sky'], points: 4080 },
  rosa: { id: 'rosa', name: 'Rosa Alvarez', handle: 'rosaa', avatar: av(8), pass: 'Ikon Pass', home: 'Mammoth Lakes, CA', bio: 'Spring corn, sunny decks and the occasional backcountry tour.', following: 156, followers: 980, days: 58, places: ['Mammoth', 'June Mountain', 'Palisades Tahoe'], points: 2760 },
  ben: { id: 'ben', name: 'Ben Okafor', handle: 'beno', avatar: initials('Ben Okafor', '#2F6FE4'), pass: 'Epic Pass', home: 'Vail, CO', bio: 'Ski patroller on my days off. Back bowls forever.', following: 98, followers: 640, days: 67, places: ['Vail', 'Beaver Creek', 'Breckenridge'], points: 1980 },
  tess: { id: 'tess', name: 'Tess Lindqvist', handle: 'tessl', avatar: initials('Tess Lindqvist', '#D93C73'), pass: 'Mountain Collective', home: 'Bozeman, MT', bio: 'Cabin weekends and big mountain days.', following: 75, followers: 310, days: 39, places: ['Big Sky', 'Telluride'], points: 870 },
  omar: { id: 'omar', name: 'Omar Haddad', handle: 'omarh', avatar: initials('Omar Haddad', '#0E7C86'), pass: 'Epic Pass', home: 'Denver, CO', bio: 'Weekend warrior. I-70 traffic survivor.', following: 51, followers: 72, days: 15, places: ['Breckenridge', 'Vail'], points: 540 },
  nia: { id: 'nia', name: 'Nia Ford', handle: 'niaf', avatar: av(0), pass: 'Epic Pass', home: 'Austin', bio: 'Learning to ski, one green run at a time.', following: 22, followers: 19, days: 4, places: ['Park City'], points: 180 },
}

export type Pin = {
  id: string
  user: string
  title: string
  tip: string
  photos: string[]
  likes: number
  when: string
  lat: number
  lng: number
  gear: { item: string; kind: string }[]
  outing: string
  sport: 'ski' | 'snowboard'
}

export const pins: Pin[] = [
  { id: 'ed1', user: 'jamie', title: 'Editor review: Park City for first-timers', tip: 'Start your first morning at Canyons Village. The lines are shorter than at Mountain Village, and the Red Pine gondola gets you to easy blue terrain fast.', photos: ['img/ski-powder-bowl.jpg', 'img/ski-ridge-sunrise.jpg'], likes: 486, when: 'This week', lat: 40.6385, lng: -111.5235, gear: [{ item: 'Skis: Blizzard Black Pearl 88', kind: 'skis' }, { item: 'Goggles: Smith 4D MAG', kind: 'goggles' }], outing: 'e1', sport: 'ski' },
  { id: 'p1', user: 'alex', title: 'Powder stash off Jupiter lift', tip: 'Go left at the top of Jupiter before 10am. The trees hold snow for days after a storm. Grab lunch at Mid-Mountain Lodge after.', photos: ['img/ski-powder-aspens.jpg', 'img/ski-trees-storm.jpg'], likes: 312, when: 'Today', lat: 40.6265, lng: -111.5465, gear: [{ item: 'Skis: Rossignol Sender 104 Ti', kind: 'skis' }, { item: 'Goggles: Smith 4D MAG', kind: 'goggles' }, { item: 'Jacket: Patagonia Powder Town', kind: 'jacket' }], outing: 'o1', sport: 'ski' },
  { id: 'p2', user: 'jess', title: 'Best burger: Mid-Mountain Lodge', tip: 'Get there before 11:30 to beat the lunch rush. The deck has the best view on the mountain.', photos: ['img/ski-corduroy-sunrise.jpg'], likes: 248, when: 'Yesterday', lat: 40.6418, lng: -111.5298, gear: [{ item: 'Skis: Blizzard Black Pearl 88', kind: 'skis' }], outing: 'j1', sport: 'ski' },
  { id: 'p3', user: 'sam', title: 'Free parking before 8am', tip: 'The Mountain Village lots fill by 8:15 on weekends. Canyons side has more room until 9.', photos: ['img/board-carve.jpg', 'img/ski-base-village.jpg'], likes: 131, when: 'Yesterday', lat: 40.6533, lng: -111.5046, gear: [{ item: 'Snowboard: Burton Custom', kind: 'snowboard' }], outing: 's1', sport: 'snowboard' },
  { id: 'p4', user: 'maya', title: 'Quiet groomers on King Con', tip: 'King Con stays empty after 2pm. Perfect for warming up the kids.', photos: ['img/ski-family.jpg'], likes: 96, when: '2 days ago', lat: 40.6395, lng: -111.5155, gear: [{ item: 'Skis: Atomic Bent 90', kind: 'skis' }], outing: 'm1', sport: 'ski' },
  { id: 'p5', user: 'lee', title: 'Sunrise from the top of Ninety-Nine 90', tip: 'First chair on a clear morning is worth the alarm. Bring a hand warmer for your phone.', photos: ['img/ski-ridge-sunrise.jpg', 'img/ski-powder-bowl.jpg'], likes: 88, when: 'Today', lat: 40.6640, lng: -111.5800, gear: [{ item: 'Skis: Volkl Mantra 102', kind: 'skis' }], outing: 'l1', sport: 'ski' },
  { id: 'p6', user: 'dan', title: 'Chairlift selfie spot', tip: 'Payday lift has the best view of town on the way up.', photos: ['img/ski-chairlift.jpg'], likes: 54, when: 'Last week', lat: 40.6485, lng: -111.5140, gear: [], outing: 'd1', sport: 'ski' },
  { id: 'p7', user: 'sam', title: 'Side hits in the terrain park', tip: 'Pick n Shovel park has fun side hits after a fresh groom.', photos: ['img/board-air.jpg', 'img/board-strap-in.jpg'], likes: 47, when: 'Last week', lat: 40.6455, lng: -111.5225, gear: [{ item: 'Snowboard: Burton Custom', kind: 'snowboard' }], outing: 's1', sport: 'snowboard' },
  { id: 'p8', user: 'nia', title: 'First green run!', tip: 'Home Run is long and gentle. Great for a first day.', photos: ['img/ski-friends-summit.jpg'], likes: 39, when: 'Today', lat: 40.6500, lng: -111.5205, gear: [], outing: 'n1', sport: 'ski' },
]

export type Category = 'Parking' | 'Lodges' | 'Bathrooms' | 'Pro shops' | 'Restaurants' | 'Lift tickets' | 'Rentals' | 'Ski school' | 'First aid' | 'Lodging' | 'Town restaurants' | 'Activities'

export const categoryStyle: Record<Category, { color: string; icon: string; label: string }> = {
  Parking: { color: '#2F6FE4', icon: 'P', label: 'Parking' },
  Lodges: { color: '#7B4CE0', icon: '⌂', label: 'Lodges' },
  Bathrooms: { color: '#5F6B7A', icon: 'WC', label: 'Bathrooms' },
  'Pro shops': { color: '#0E7C86', icon: '$', label: 'Pro shops' },
  Restaurants: { color: '#F2762E', icon: '🍴', label: 'Restaurants' },
  'Lift tickets': { color: '#1E9E5A', icon: '🎟', label: 'Lift tickets' },
  Rentals: { color: '#B8860B', icon: 'R', label: 'Rentals' },
  'Ski school': { color: '#C2410C', icon: 'S', label: 'Ski school' },
  'First aid': { color: '#DC2626', icon: '+', label: 'First aid' },
  Lodging: { color: '#7B4CE0', icon: '🛏', label: 'Lodging' },
  'Town restaurants': { color: '#F2762E', icon: '🍴', label: 'Restaurants' },
  Activities: { color: '#D93C73', icon: '★', label: 'Activities' },
}

export type Amenity = { id: string; cat: Category; name: string; lat: number; lng: number; note: string }

export const amenities: Amenity[] = [
  { id: 'a1', cat: 'Parking', name: 'Mountain Village lots', lat: 40.6528, lng: -111.5052, note: 'Free before 8am on weekdays · reservations on weekends' },
  { id: 'a2', cat: 'Parking', name: 'Canyons Village lot', lat: 40.6878, lng: -111.5512, note: 'Free · shuttle to the Cabriolet' },
  { id: 'a3', cat: 'Parking', name: 'Town Lift lot', lat: 40.6452, lng: -111.4985, note: 'Paid · walk to Main Street' },
  { id: 'a4', cat: 'Lodges', name: 'Mid-Mountain Lodge', lat: 40.6418, lng: -111.5285, note: 'Burgers, chili, big deck' },
  { id: 'a5', cat: 'Lodges', name: 'Summit House', lat: 40.6305, lng: -111.5330, note: 'Top of Bonanza · soup and views' },
  { id: 'a6', cat: 'Lodges', name: 'Red Pine Lodge', lat: 40.6735, lng: -111.5665, note: 'Canyons side · top of the gondola' },
  { id: 'a7', cat: 'Bathrooms', name: 'Base restrooms', lat: 40.6510, lng: -111.5090, note: 'Resort Center' },
  { id: 'a8', cat: 'Bathrooms', name: 'Summit restrooms', lat: 40.6300, lng: -111.5345, note: 'Summit House' },
  { id: 'a9', cat: 'Pro shops', name: 'Resort Center pro shop', lat: 40.6517, lng: -111.5068, note: 'Tunes, gear, demos' },
  { id: 'a10', cat: 'Restaurants', name: 'Après deck', lat: 40.6519, lng: -111.5078, note: 'Fondue and local beer' },
  { id: 'a11', cat: 'Lift tickets', name: 'Mountain Village ticket windows', lat: 40.6512, lng: -111.5072, note: 'Buy online to save' },
  { id: 'a12', cat: 'Lift tickets', name: 'Canyons Village ticket windows', lat: 40.6858, lng: -111.5555, note: 'Buy online to save' },
  { id: 'a13', cat: 'Rentals', name: 'Village rentals', lat: 40.6522, lng: -111.5085, note: 'Skis, boards, helmets' },
  { id: 'a14', cat: 'Ski school', name: 'Ski & Ride School', lat: 40.6507, lng: -111.5100, note: 'Lessons for kids and adults' },
  { id: 'a15', cat: 'First aid', name: 'Ski patrol', lat: 40.6312, lng: -111.5352, note: 'Summit · call 911 in an emergency' },
  { id: 'a16', cat: 'Lodging', name: 'Slopeside resort', lat: 40.6502, lng: -111.5098, note: 'Ski-in/ski-out' },
  { id: 'a17', cat: 'Lodging', name: 'Main Street hotel', lat: 40.6455, lng: -111.4962, note: 'Walk to dinner' },
  { id: 'a18', cat: 'Lodging', name: 'Canyons condo rentals', lat: 40.6842, lng: -111.5528, note: 'Sleeps 8, gondola 5 min' },
  { id: 'a19', cat: 'Town restaurants', name: 'Main Street bistro', lat: 40.6430, lng: -111.4958, note: 'Book ahead on weekends' },
  { id: 'a20', cat: 'Town restaurants', name: 'Breakfast café', lat: 40.6448, lng: -111.4972, note: 'The best latte in town' },
  { id: 'a21', cat: 'Activities', name: 'Olympic Park bobsled', lat: 40.7110, lng: -111.5620, note: 'Winter rides, book ahead' },
  { id: 'a22', cat: 'Activities', name: 'Snowshoe tours', lat: 40.6605, lng: -111.5190, note: 'Guided, all levels' },
]

export type Stay = { id: string; kind: 'Resort' | 'Hotel' | 'Rental' | 'Restaurant'; name: string; meta: string; verdict: string; good: boolean; note: string; img: string; outing: string }

export const jessStays: Stay[] = [
  { id: 's1', kind: 'Resort', name: 'Slopeside resort', meta: 'Park City · 3 nights · Jan 2027 · $$$$', verdict: 'Would stay again', good: true, note: 'Ski-in/ski-out, hot tub at the base.', img: 'img/lodging-resort.jpg', outing: 'j1' },
  { id: 's2', kind: 'Hotel', name: 'Main Street hotel', meta: 'Park City · 2 nights · Feb 2026 · $$$', verdict: 'Would stay again', good: true, note: 'Walk to dinner, free shuttle to the lifts.', img: 'img/lodging-hotel.jpg', outing: 'j1' },
  { id: 's3', kind: 'Rental', name: 'Family condo rental', meta: 'Canyons Village · 4 nights · Mar 2026 · $$$', verdict: 'Would stay again', good: true, note: 'Sleeps 8, full kitchen, gondola 5 min.', img: 'img/lodging-condo.jpg', outing: 'j1' },
  { id: 's4', kind: 'Hotel', name: 'Budget inn', meta: 'Kimball Jct · 1 night · Dec 2025 · $$', verdict: 'Skip it', good: false, note: 'Cheap, but a 20 min drive to the lifts.', img: 'img/lodging-hotel.jpg', outing: 'j1' },
  { id: 's5', kind: 'Restaurant', name: 'Mid-Mountain Lodge', meta: 'On mountain · Lunch · $$', verdict: 'Would go back', good: true, note: 'Order: the chili bread bowl.', img: 'img/food-chili.jpg', outing: 'j1' },
  { id: 's6', kind: 'Restaurant', name: 'Après deck', meta: 'Base village · Après · $$', verdict: 'Would go back', good: true, note: 'Order: fondue + local IPA. Gets busy at 3.', img: 'img/food-fondue.jpg', outing: 'j1' },
  { id: 's7', kind: 'Restaurant', name: 'Main Street bistro', meta: 'Old Town · Dinner · $$$', verdict: 'Would go back', good: true, note: 'Book 2 days ahead on weekends.', img: 'img/food-fondue.jpg', outing: 'j1' },
  { id: 's8', kind: 'Restaurant', name: 'Breakfast café', meta: 'Old Town · Breakfast · $', verdict: 'Would go back', good: true, note: 'Order: breakfast burrito and a latte.', img: 'img/food-chili.jpg', outing: 'j1' },
]

export const alexStays: Stay[] = [
  { id: 'as1', kind: 'Resort', name: 'Slopeside lodge', meta: 'Park City · 2 nights · Jan 2027 · $$$$', verdict: 'Would stay again', good: true, note: 'Boot room and a pool after skiing.', img: 'img/lodging-resort.jpg', outing: 'o1' },
  { id: 'as2', kind: 'Rental', name: 'Mountain hostel', meta: 'Alta · 3 nights · Dec 2026 · $$', verdict: 'Would stay again', good: true, note: 'Bunk rooms, family dinners, first tram.', img: 'img/lodging-condo.jpg', outing: 'o3' },
  { id: 'as3', kind: 'Restaurant', name: 'Mid-Mountain Lodge', meta: 'On mountain · Lunch · $$', verdict: 'Would go back', good: true, note: 'Order: the burger.', img: 'img/food-chili.jpg', outing: 'o1' },
  { id: 'as4', kind: 'Hotel', name: 'Town motel', meta: 'Jackson · 1 night · Mar 2026 · $', verdict: 'Skip it', good: false, note: 'Thin walls, early checkout.', img: 'img/lodging-hotel.jpg', outing: 'o4' },
]

export type GearItem = { cat: string; name: string; rating: number; img: string }

export const lockers: Record<string, GearItem[]> = {
  Skiing: [
    { cat: 'Skis', name: 'Rossignol Sender 104 Ti', rating: 4, img: 'img/gear-skis.jpg' },
    { cat: 'Boots', name: 'Tecnica Cochise 120', rating: 5, img: 'img/gear-boots.jpg' },
    { cat: 'Bindings', name: 'Marker Griffon 13', rating: 3, img: 'img/gear-bindings.jpg' },
    { cat: 'Goggles', name: 'Smith 4D MAG', rating: 4, img: 'img/gear-goggles.jpg' },
    { cat: 'Helmet', name: 'Smith Mission MIPS', rating: 5, img: 'img/gear-helmet.jpg' },
    { cat: 'Jacket', name: 'Patagonia Powder Town', rating: 4, img: 'img/gear-jacket.jpg' },
  ],
  Snowboarding: [
    { cat: 'Snowboard', name: 'Burton Custom 158', rating: 5, img: 'img/gear-snowboard.jpg' },
    { cat: 'Goggles', name: 'Smith 4D MAG', rating: 4, img: 'img/gear-goggles.jpg' },
    { cat: 'Helmet', name: 'Smith Mission MIPS', rating: 5, img: 'img/gear-helmet.jpg' },
  ],
  'Mountain Biking': [
    { cat: 'Helmet', name: 'Smith Mainline', rating: 4, img: 'img/gear-helmet.jpg' },
    { cat: 'Jacket', name: 'Patagonia Dirt Roamer', rating: 3, img: 'img/gear-jacket.jpg' },
  ],
}

export const whenRank = (w: string) => ({ 'just now': -1, today: 0, yesterday: 1, '2 days ago': 2, '3 days ago': 3, 'last week': 7 } as Record<string, number>)[w.toLowerCase()] ?? 30

export type Outing = {
  id: string; user: string; title: string; place: string; dates: string; cover: string; photos: string[]; pass: string; tips: number; upcoming?: boolean; friends?: number
  likes?: number; posted?: number // community page: like count and days since it was shared
  sport?: 'ski' | 'snowboard'; blurb?: string
}

export const outings: Outing[] = [
  { id: 'o1', user: 'alex', title: 'Park City long weekend', place: 'Park City, Utah', dates: 'Fri Jan 9 – Sun Jan 11, 2027', cover: 'img/ski-powder-aspens.jpg', photos: ['img/ski-powder-aspens.jpg', 'img/ski-trees-storm.jpg', 'img/ski-chairlift.jpg', 'img/ski-corduroy-sunrise.jpg', 'img/ski-friends-summit.jpg', 'img/ski-base-village.jpg'], pass: 'Epic Pass', tips: 3, upcoming: true, friends: 3 },
  { id: 'o2', user: 'alex', title: 'Bluebird day at Park City', place: 'Park City Mountain', dates: 'Jan 2', cover: 'img/ski-corduroy-sunrise.jpg', photos: ['img/ski-corduroy-sunrise.jpg', 'img/ski-ridge-sunrise.jpg'], pass: 'Epic Pass', tips: 3, likes: 141, posted: 15, sport: 'ski' },
  { id: 'o3', user: 'alex', title: 'Storm skiing at Alta', place: 'Alta', dates: 'Dec 21', cover: 'img/ski-trees-storm.jpg', photos: ['img/ski-trees-storm.jpg', 'img/ski-powder-bowl.jpg'], pass: 'Ikon Pass', tips: 3, likes: 276, posted: 27, sport: 'ski' },
  { id: 'o4', user: 'alex', title: 'Opening day laps', place: 'Park City Mountain', dates: 'Nov 22', cover: 'img/ski-chairlift.jpg', photos: ['img/ski-chairlift.jpg'], pass: 'Epic Pass', tips: 3 },
  { id: 'o5', user: 'alex', title: 'Snowboard day with Sam', place: 'Park City Mountain', dates: 'Nov 30', cover: 'img/board-carve.jpg', photos: ['img/board-carve.jpg', 'img/board-air.jpg'], pass: 'Epic Pass', tips: 2 },
  { id: 'j1', user: 'jess', title: 'Family week in Park City', place: 'Park City, Utah', dates: 'Jan 3 – Jan 6, 2027', cover: 'img/ski-family.jpg', photos: ['img/ski-family.jpg', 'img/ski-corduroy-sunrise.jpg', 'img/food-fondue.jpg'], pass: 'Epic Pass', tips: 6, likes: 642, posted: 3, sport: 'ski', blurb: 'Four days, two kids, one ski school drop-off that actually worked. Where we stayed, ate and skied.' },
  { id: 's1', user: 'sam', title: 'Park laps', place: 'Park City Mountain', dates: 'Dec 12', cover: 'img/board-air.jpg', photos: ['img/board-air.jpg', 'img/board-carve.jpg'], pass: 'Epic Pass', tips: 2, likes: 188, posted: 5, sport: 'snowboard', blurb: 'Park laps at Pick n Shovel and the best side hits after a fresh groom.' },
  { id: 'm1', user: 'maya', title: 'Groomer day', place: 'Park City Mountain', dates: 'Dec 11', cover: 'img/ski-family.jpg', photos: ['img/ski-family.jpg'], pass: 'Ikon Pass', tips: 1, likes: 121, posted: 6, sport: 'ski', blurb: 'A mellow groomer day with the kids. King Con after 2pm is empty.' },
  { id: 'l1', user: 'lee', title: 'Dawn patrol', place: 'Park City Mountain', dates: 'Dec 10', cover: 'img/ski-ridge-sunrise.jpg', photos: ['img/ski-ridge-sunrise.jpg', 'img/ski-powder-bowl.jpg'], pass: 'Epic Pass', tips: 2, likes: 305, posted: 7, sport: 'ski', blurb: 'Dawn patrol to the top of Ninety-Nine 90 for sunrise, then tram laps.' },
  { id: 'd1', user: 'dan', title: 'Crew trip', place: 'Park City Mountain', dates: 'Dec 5', cover: 'img/ski-chairlift.jpg', photos: ['img/ski-chairlift.jpg'], pass: 'Day ticket', tips: 1, likes: 64, posted: 12, sport: 'ski', blurb: 'Our once-a-year crew trip. Cheap eats, chairlift selfies and one big night out.' },
  { id: 'e1', user: 'jamie', title: 'Reviewing Park City Mountain', place: 'Park City, Utah', dates: 'Dec 8 – Dec 11', cover: 'img/ski-powder-bowl.jpg', photos: ['img/ski-powder-bowl.jpg', 'img/ski-ridge-sunrise.jpg', 'img/ski-base-village.jpg'], pass: 'SKI Magazine', tips: 1, likes: 1180, posted: 6, sport: 'ski', blurb: 'Four days testing Park City for SKI Magazine: the best first morning, lunch spots and where to stay.' },
  { id: 'n1', user: 'nia', title: 'First day on skis', place: 'Park City Mountain', dates: 'Dec 4', cover: 'img/ski-friends-summit.jpg', photos: ['img/ski-friends-summit.jpg'], pass: 'Day ticket', tips: 1, likes: 97, posted: 13, sport: 'ski', blurb: 'My very first day on skis. Home Run was long, gentle and perfect.' },
  // Community outings across U.S. resorts (Community page, Dec 17)
  { id: 'c1', user: 'kai', title: 'Corbet\'s Couloir, finally', place: 'Jackson Hole, WY', dates: 'Dec 13 – Dec 15', cover: 'img/ski-ridge-sunrise.jpg', photos: ['img/ski-ridge-sunrise.jpg', 'img/ski-powder-bowl.jpg', 'img/stays/lodge-pool.jpg'], pass: 'Ikon Pass', tips: 5, likes: 1420, posted: 2, sport: 'ski', blurb: 'Three days of tram laps, one very steep entrance and the best waffles at the top.' },
  { id: 'c2', user: 'rosa', title: 'Bluebird weekend at Mammoth', place: 'Mammoth Lakes, CA', dates: 'Dec 12 – Dec 14', cover: 'img/ski-corduroy-sunrise.jpg', photos: ['img/ski-corduroy-sunrise.jpg', 'img/stays/hotel-mainstreet.jpg', 'img/food-fondue.jpg'], pass: 'Ikon Pass', tips: 6, likes: 890, posted: 1, sport: 'ski', blurb: 'Start at Canyon Lodge, lunch at the Mill, après in the Village. Repeat.' },
  { id: 'c3', user: 'ben', title: 'Back bowls on a powder day', place: 'Vail, CO', dates: 'Dec 15', cover: 'img/ski-powder-aspens.jpg', photos: ['img/ski-powder-aspens.jpg', 'img/ski-trees-storm.jpg'], pass: 'Epic Pass', tips: 4, likes: 760, posted: 1, sport: 'ski', blurb: 'Fourteen inches overnight. Here is how to get to Sun Down Bowl before it gets tracked.' },
  { id: 'c4', user: 'tess', title: 'Cabin weekend in Big Sky', place: 'Big Sky, MT', dates: 'Dec 5 – Dec 7', cover: 'img/stays/cabin-forest.jpg', photos: ['img/stays/cabin-forest.jpg', 'img/ski-friends-summit.jpg'], pass: 'Mountain Collective', tips: 3, likes: 512, posted: 9, sport: 'ski', blurb: 'Wood stove, snowshoes and Lone Peak on a clear day.' },
  { id: 'c5', user: 'omar', title: 'Beat the I-70 traffic', place: 'Breckenridge, CO', dates: 'Dec 14', cover: 'img/ski-chairlift.jpg', photos: ['img/ski-chairlift.jpg', 'img/stays/townhome-living.jpg'], pass: 'Epic Pass', tips: 4, likes: 233, posted: 0, sport: 'ski', blurb: 'Leave Denver at 5:45, park at Peak 9, first chair by 8:30. The full playbook.' },
  { id: 'c6', user: 'sam', title: 'Splitboard tour at Brighton', place: 'Brighton, UT', dates: 'Dec 9', cover: 'img/board-strap-in.jpg', photos: ['img/board-strap-in.jpg', 'img/board-carve.jpg'], pass: 'Epic Pass', tips: 3, likes: 344, posted: 8, sport: 'snowboard', blurb: 'An easy first tour from the Brighton lot, with a beacon check at the gate.' },
  { id: 'c7', user: 'lee', title: 'Tram laps at Snowbird', place: 'Snowbird, UT', dates: 'Dec 6', cover: 'img/ski-ridge-sunrise.jpg', photos: ['img/ski-ridge-sunrise.jpg', 'img/ski-powder-bowl.jpg'], pass: 'Ikon Pass', tips: 2, likes: 418, posted: 11, sport: 'ski', blurb: 'Ten tram laps before lunch. Where the lines are short and where to stop for soup.' },
  { id: 'c8', user: 'maya', title: 'Tree skiing at Alta', place: 'Alta, UT', dates: 'Dec 2', cover: 'img/ski-trees-storm.jpg', photos: ['img/ski-trees-storm.jpg', 'img/ski-powder-aspens.jpg'], pass: 'Ikon Pass', tips: 3, likes: 377, posted: 14, sport: 'ski', blurb: 'The best tree runs off Supreme, plus the coffee stop that makes the day.' },
  { id: 'c9', user: 'jamie', title: 'Testing skis at Telluride', place: 'Telluride, CO', dates: 'Dec 1 – Dec 3', cover: 'img/stays/lodge-bluebird.jpg', photos: ['img/stays/lodge-bluebird.jpg', 'img/ski-corduroy-sunrise.jpg'], pass: 'SKI Magazine', tips: 4, likes: 940, posted: 16, sport: 'ski', blurb: 'Our gear test week: 40 skis, 3 days, one very sore set of legs.' },
  { id: 'c10', user: 'kai', title: 'Grand Targhee storm day', place: 'Alta, WY', dates: 'Nov 29', cover: 'img/ski-friends-summit.jpg', photos: ['img/ski-friends-summit.jpg', 'img/ski-trees-storm.jpg'], pass: 'Ikon Pass', tips: 2, likes: 655, posted: 19, sport: 'ski', blurb: 'Over the pass to Targhee when Jackson is socked in. Worth the drive.' },
  { id: 'c11', user: 'rosa', title: 'June Mountain with the kids', place: 'June Lake, CA', dates: 'Nov 28', cover: 'img/ski-family.jpg', photos: ['img/ski-family.jpg', 'img/stays/motel-lodge.jpg'], pass: 'Ikon Pass', tips: 3, likes: 288, posted: 20, sport: 'ski', blurb: 'Smaller, cheaper and quieter than Mammoth. Kids loved the lake views.' },
  { id: 'c12', user: 'ben', title: 'Beaver Creek cookie run', place: 'Beaver Creek, CO', dates: 'Nov 26', cover: 'img/ski-base-village.jpg', photos: ['img/ski-base-village.jpg', 'img/stays/lodge-lobby.jpg'], pass: 'Epic Pass', tips: 2, likes: 199, posted: 22, sport: 'ski', blurb: 'Free cookies at 3pm, heated escalators and very soft corduroy.' },
  { id: 'c13', user: 'jess', title: 'Girls trip to Deer Valley', place: 'Park City, UT', dates: 'Nov 21 – Nov 23', cover: 'img/stays/lodge-skiin-dusk.jpg', photos: ['img/stays/lodge-skiin-dusk.jpg', 'img/food-chili.jpg'], pass: 'Epic Pass', tips: 5, likes: 470, posted: 25, sport: 'ski', blurb: 'Groomers, turkey chili at Silver Lake and a spa afternoon.' },
  { id: 'c14', user: 'omar', title: 'Opening weekend at Keystone', place: 'Keystone, CO', dates: 'Nov 8', cover: 'img/board-air.jpg', photos: ['img/board-air.jpg', 'img/board-carve.jpg'], pass: 'Epic Pass', tips: 1, likes: 82, posted: 38, sport: 'snowboard', blurb: 'One run open, 400 people in line, still worth it.' },
]

export const stats = [
  { value: '112 in', label: 'Snowpack (summit)' },
  { value: '8 in', label: 'New snow 24h' },
  { value: '28° / 19°F', label: 'Temp base / summit' },
  { value: '3,226 ft', label: 'Vertical drop' },
  { value: '7,300 ac', label: 'Skiable terrain' },
  { value: '38 / 41', label: 'Lifts open' },
]

export const feed = [
  { who: 'Park City Mountain', kind: 'Place you follow', avatar: 'img/ski-base-village.jpg', text: '8 in of new snow overnight. 12 new pins today.' },
  { who: 'Jess Morgan', kind: 'Person you follow', avatar: av(6), text: 'Added 3 places to Stays & Eats from Park City.', img: 'img/food-fondue.jpg' },
  { who: 'Deer Valley', kind: 'Place you follow', avatar: 'img/ski-corduroy-sunrise.jpg', text: 'Lift tickets drop to $189 on Jan 14.' },
  { who: 'Sam Diaz', kind: 'Person you follow', avatar: av(1), text: 'Added Burton Custom to their Snowboarding locker.', img: 'img/board-carve.jpg' },
]

export const messages = [
  { id: 'g1', name: 'Park City crew (4)', group: true, avatars: [av(1), av(6), av(3)], last: 'Sam: First chair at 8:30?', time: '9:12 AM', unread: 2 },
  { id: 'g2', name: 'Jess Morgan', group: false, avatars: [av(6)], last: 'The condo has room for 2 more!', time: 'Yesterday', unread: 0 },
  { id: 'g3', name: 'Alta storm day (3)', group: true, avatars: [av(2), av(5)], last: 'Lee: Tram line was 40 min', time: 'Mon', unread: 0 },
]

export const thread = [
  { from: 'sam', text: 'Snow report says 8 inches overnight 🙌' },
  { from: 'jess', text: 'We are in! Kids are in ski school until 3.' },
  { from: 'alex', text: 'Meet at the base of Jupiter?' },
  { from: 'sam', text: 'First chair at 8:30?' },
]

export const article = {
  title: 'Everything I Wish I Knew Before Skiing Park City For The First Time',
  subhead: "How to tackle the U.S's largest ski resort while snagging the best latte in town.",
  source: 'SKI Magazine',
  img: 'img/article-park-city.jpg',
  url: 'https://www.skimag.com/ski-resort-life/first-time-park-city/',
}


// Sample lift ticket window prices for the demo. At launch these come from Park City directly.
export function ticketPrice(d: Date): number {
  const day = d.getDay()
  const m = d.getMonth()
  const date = d.getDate()
  const holiday = (m === 11 && date >= 20) || (m === 0 && date <= 3) || (m === 0 && date >= 16 && date <= 19) || (m === 1 && date >= 13 && date <= 16)
  if (holiday) return 319
  if (day === 0 || day === 6) return 289
  if (day === 5) return 269
  return 249
}

/* ---------- Lodging and restaurant details (shown in the left panel when a place pin is tapped) ---------- */
export type PlaceDetail = {
  img: string; kind: string; price: string; rating: number; reviews: number
  address: string; hours: string; highlights: string[]
  tip?: { user: string; text: string }
  cta: string; partner: string
}
export const bookableCats: Category[] = ['Lodging', 'Restaurants', 'Town restaurants']
export const placeDetails: Record<string, PlaceDetail> = {
  a16: { img: 'img/lodging-resort.jpg', kind: 'Resort', price: 'from $489 / night', rating: 4.7, reviews: 1284, address: 'Mountain Village, Park City', hours: 'Check-in 4pm · check-out 11am', highlights: ['Ski-in / ski-out', 'Hot tubs at the base', 'Free ski valet'], tip: { user: 'jess', text: 'Ask for a slope-facing room on a high floor. Ski valet saves 20 minutes every morning.' }, cta: 'Book a room', partner: 'the resort' },
  a17: { img: 'img/lodging-hotel.jpg', kind: 'Hotel', price: 'from $289 / night', rating: 4.5, reviews: 862, address: 'Main Street, Park City', hours: 'Check-in 3pm · check-out 11am', highlights: ['Walk to dinner', 'Free shuttle to the lifts', 'Breakfast included'], tip: { user: 'jess', text: 'Walk to dinner, then take the free shuttle to the lifts in the morning.' }, cta: 'Book a room', partner: 'the hotel' },
  a18: { img: 'img/lodging-condo.jpg', kind: 'Rental', price: 'from $640 / night', rating: 4.8, reviews: 214, address: 'Canyons Village, Park City', hours: 'Sleeps 8 · 3 night minimum', highlights: ['Gondola 5 minutes away', 'Full kitchen', 'Fireplace and ski lockers'], tip: { user: 'sam', text: 'Great for groups. Stock the kitchen in town before you drive up.' }, cta: 'Check availability', partner: 'the rental host' },
  a10: { img: 'img/food-fondue.jpg', kind: 'Restaurant', price: '$$', rating: 4.4, reviews: 531, address: 'Resort Center, Mountain Village', hours: 'Open 11am to 8pm', highlights: ['Fondue for two', 'Local beer on tap', 'Live music on Saturdays'], tip: { user: 'maya', text: 'Grab a deck table by 3:30 before the après crowd shows up.' }, cta: 'Reserve a table', partner: 'the restaurant' },
  a19: { img: 'img/food-chili.jpg', kind: 'Restaurant', price: '$$$', rating: 4.6, reviews: 977, address: 'Main Street, Park City', hours: 'Open 5pm to 10pm', highlights: ['Mountain comfort food', 'Book ahead on weekends', 'Kids menu'], tip: { user: 'jess', text: 'Book a week ahead for Saturday. The bison chili is the move.' }, cta: 'Reserve a table', partner: 'the restaurant' },
  a20: { img: 'img/ski-base-village.jpg', kind: 'Café', price: '$', rating: 4.8, reviews: 1410, address: 'Lower Main Street, Park City', hours: 'Open 6:30am to 2pm', highlights: ['The best latte in town', 'Breakfast burritos to go', 'Opens before first chair'], tip: { user: 'alex', text: 'Order ahead on the app, the line gets long by 8.' }, cta: 'Order ahead', partner: 'the café' },
}

/* Turn a pin's "Category: Name" gear line into a gear card (uses the owner's locker rating when we have it) */
const kindImg: Record<string, string> = { skis: 'img/gear-skis.jpg', snowboard: 'img/gear-snowboard.jpg', goggles: 'img/gear-goggles.jpg', jacket: 'img/gear-jacket.jpg', boots: 'img/gear-boots.jpg', helmet: 'img/gear-helmet.jpg', bindings: 'img/gear-bindings.jpg' }
export function gearCardFor(g: { item: string; kind: string }): GearItem {
  const [cat, ...rest] = g.item.split(': ')
  const name = rest.join(': ') || g.item
  const known = Object.values(lockers).flat().find(x => x.name === name || name.startsWith(x.name))
  return { cat, name, rating: known?.rating ?? 4, img: known?.img ?? kindImg[g.kind] ?? 'img/gear-skis.jpg' }
}
