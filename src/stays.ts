// Sample data for the Travel → Stays landing page (demo only, hand-written).
export type Season = 'winter' | 'spring' | 'summer' | 'fall'

export const seasons: { id: Season; label: string; sub: string; blurb: string }[] = [
  { id: 'winter', label: 'Winter', sub: 'Ski season · Dec–Apr', blurb: 'Hand-picked for ski season: slopeside, walkable or great value.' },
  { id: 'spring', label: 'Spring', sub: 'Spring skiing · Apr–May', blurb: 'Corn snow, sunny decks and late-season deals.' },
  { id: 'summer', label: 'Summer', sub: 'Hike + bike · Jun–Aug', blurb: 'Trailheads, lift-served biking and Main Street patios.' },
  { id: 'fall', label: 'Fall', sub: 'Foliage · Sep–Nov', blurb: 'Golden aspens, quiet trails and cozy fireplaces.' },
]

export type Stay = {
  id: string; name: string; kind: string; location: string; area: string; img: string
  rating: number; reviews: number; saves: number; addedDaysAgo: number
  price: Record<Season, number>
  highlights: string[]
  tip?: { user: string; text: string }
  cta: string
  mapPlace?: string // amenity id on the map, for "View on map"
}

const P = (w: number, sp: number, su: number, f: number) => ({ winter: w, spring: sp, summer: su, fall: f })

export const stays: Stay[] = [
  { id: 's1', name: 'Slopeside Resort', kind: 'Resort · Ski-in / ski-out', location: 'Park City, UT', area: 'Mountain Village · steps from Payday lift', img: 'img/lodging-resort.jpg', rating: 4.7, reviews: 1284, saves: 1640, addedDaysAgo: 40, price: P(489, 329, 279, 239), highlights: ['Ski valet and boot lockers', 'Heated outdoor pool + hot tubs', 'Kids ski free Sun–Thu'], tip: { user: 'jess', text: 'Ask for a slope-facing room on a high floor. Ski valet saves 20 minutes every morning.' }, cta: 'Book a room', mapPlace: 'a16' },
  { id: 's2', name: 'Teton Village Lodge', kind: 'Hotel · Ski-in / ski-out', location: 'Jackson Hole, WY', area: 'Teton Village · 2 min walk to the Aerial Tram', img: 'img/stays/lodge-pool.jpg', rating: 4.8, reviews: 912, saves: 1520, addedDaysAgo: 12, price: P(529, 349, 299, 259), highlights: ['Outdoor heated pool', 'Tram and gondola a short walk away', 'Après bar with fire pits'], tip: { user: 'sam', text: 'Get in the tram line by 8:30 on a powder day. The pool is empty around 4pm while everyone is at après.' }, cta: 'Check availability' },
  { id: 's3', name: 'Mammoth Village Inn', kind: 'Boutique hotel · In town', location: 'Mammoth Lakes, CA', area: 'The Village · gondola to Canyon Lodge', img: 'img/stays/hotel-mainstreet.jpg', rating: 4.6, reviews: 648, saves: 1310, addedDaysAgo: 5, price: P(329, 239, 259, 219), highlights: ['Walk to Village restaurants', 'Gondola to the mountain', 'Breakfast included'], tip: { user: 'maya', text: 'Take the Village gondola up and ski Canyon Lodge first. Shorter lines than Main Lodge.' }, cta: 'Book a room' },
  { id: 's4', name: 'Powder Ridge Lodge', kind: 'Resort', location: 'Vail, CO', area: 'Lionshead Village', img: 'img/stays/lodge-skiin-dusk.jpg', rating: 4.7, reviews: 1051, saves: 1400, addedDaysAgo: 30, price: P(459, 309, 269, 229), highlights: ['Ski-in / ski-out', 'Spa and steam room', 'Free parking'], tip: { user: 'lee', text: 'First chair is a 2 minute walk. Book the spa for your last afternoon.' }, cta: 'Book a room' },
  { id: 's5', name: 'Bluebird Haus', kind: 'Hotel', location: 'Telluride, CO', area: 'Mountain Village', img: 'img/stays/lodge-bluebird.jpg', rating: 4.9, reviews: 402, saves: 1200, addedDaysAgo: 2, price: P(612, 389, 319, 279), highlights: ['Slopeside terrace', 'Boot warmers', 'Rooftop hot tub'], tip: { user: 'dan', text: 'Lunch on the terrace on a bluebird day is the move.' }, cta: 'Book a room' },
  { id: 's6', name: 'Aspen Hollow Cabin', kind: 'Cabin rental', location: 'Big Sky, MT', area: 'Meadow Village', img: 'img/stays/cabin-forest.jpg', rating: 4.8, reviews: 88, saves: 980, addedDaysAgo: 8, price: P(395, 289, 345, 310), highlights: ['Sleeps 6', 'Wood stove', 'Trailhead out the door'], tip: { user: 'nia', text: 'Bring snowshoes. The trail behind the cabin is magic at night.' }, cta: 'Check availability' },
  { id: 's7', name: 'Peak 9 Townhome', kind: 'Vacation rental', location: 'Breckenridge, CO', area: 'Peak 9 · ski-in', img: 'img/stays/townhome-living.jpg', rating: 4.9, reviews: 61, saves: 910, addedDaysAgo: 3, price: P(780, 520, 460, 410), highlights: ['Sleeps 10', 'Ski-in / ski-out', 'Private hot tub'], cta: 'Check availability' },
  { id: 's8', name: 'Stonehearth Lodge', kind: 'Hotel', location: 'Stowe, VT', area: 'Mountain Road', img: 'img/stays/lodge-lobby.jpg', rating: 4.6, reviews: 733, saves: 860, addedDaysAgo: 21, price: P(389, 259, 239, 209), highlights: ['Giant stone fireplace', 'Après in the lobby', 'Shuttle to Main Street'], cta: 'Book a room' },
  { id: 's9', name: 'Fireside Condos', kind: 'Condo', location: 'Steamboat Springs, CO', area: 'Ski Time Square · free shuttle', img: 'img/stays/condo-bedroom.jpg', rating: 4.7, reviews: 215, saves: 790, addedDaysAgo: 14, price: P(299, 199, 189, 169), highlights: ['Full kitchen', 'Fireplace', 'Free shuttle stop'], cta: 'Check availability' },
  { id: 's10', name: 'Hyman Ave Lofts', kind: 'Vacation rental', location: 'Aspen, CO', area: 'Downtown · walk to the Silver Queen Gondola', img: 'img/lodging-condo.jpg', rating: 4.5, reviews: 122, saves: 720, addedDaysAgo: 6, price: P(265, 199, 229, 189), highlights: ['Walk to dinner', 'Washer and dryer', 'Mountain views'], cta: 'Check availability' },
  { id: 's11', name: 'Trailhead Motor Lodge', kind: 'Budget hotel', location: 'Sun Valley, ID', area: 'Ketchum · bus to River Run', img: 'img/stays/motel-lodge.jpg', rating: 4.3, reviews: 540, saves: 655, addedDaysAgo: 45, price: P(149, 109, 119, 99), highlights: ['Free parking', 'Ski racks', 'Bus to both bases'], cta: 'Book a room' },
  { id: 's12', name: "Miner's Row Hotel", kind: 'Boutique hotel', location: 'Park City, UT', area: 'Historic Main Street', img: 'img/lodging-hotel.jpg', rating: 4.4, reviews: 317, saves: 610, addedDaysAgo: 18, price: P(219, 169, 189, 159), highlights: ['Rooftop bar', 'Steps from Town Lift', 'Pet friendly'], cta: 'Book a room' },
  { id: 's13', name: 'Payday Peak Residences', kind: 'Resort', location: 'Park City, UT', area: 'Mountain Village · ski-in', img: 'img/lodging-resort.jpg', rating: 4.8, reviews: 276, saves: 590, addedDaysAgo: 1, price: P(545, 359, 299, 259), highlights: ['2–4 bedroom residences', 'Ski valet', 'Kids club'], cta: 'Check availability' },
  { id: 's14', name: 'Cabriolet Lodge', kind: 'Hotel', location: 'Park City, UT', area: 'Canyons Village', img: 'img/stays/lodge-pool.jpg', rating: 4.6, reviews: 389, saves: 540, addedDaysAgo: 27, price: P(342, 239, 219, 189), highlights: ['Outdoor pool', 'Ski shop on site', 'Free breakfast'], cta: 'Book a room' },
  { id: 's15', name: 'Heber Avenue Suites', kind: 'Boutique hotel', location: 'Park City, UT', area: 'Old Town', img: 'img/stays/hotel-mainstreet.jpg', rating: 4.5, reviews: 198, saves: 505, addedDaysAgo: 9, price: P(289, 209, 229, 189), highlights: ['Suites with kitchens', 'Walk to Town Lift', 'Heated garage'], cta: 'Book a room' },
  { id: 's16', name: 'Rio Hondo Chalet', kind: 'Vacation rental', location: 'Taos, NM', area: 'Taos Ski Valley', img: 'img/stays/cabin-forest.jpg', rating: 4.9, reviews: 44, saves: 470, addedDaysAgo: 4, price: P(690, 450, 420, 380), highlights: ['Sleeps 12', 'Sauna', 'Shuttle on request'], cta: 'Check availability' },
  { id: 's17', name: 'Snowcrest Inn', kind: 'Hotel', location: 'Killington, VT', area: 'Killington Road', img: 'img/stays/lodge-skiin-dusk.jpg', rating: 4.2, reviews: 610, saves: 430, addedDaysAgo: 60, price: P(199, 139, 149, 129), highlights: ['Indoor pool', 'Free shuttle', 'Family rooms'], cta: 'Book a room' },
  { id: 's18', name: 'Gothic Condos', kind: 'Condo', location: 'Crested Butte, CO', area: 'Mt. Crested Butte base', img: 'img/stays/condo-bedroom.jpg', rating: 4.4, reviews: 158, saves: 400, addedDaysAgo: 11, price: P(239, 169, 159, 139), highlights: ['Full kitchen', 'Rail trail access', 'Free parking'], cta: 'Check availability' },
  { id: 's19', name: 'Olympic Valley Lodge', kind: 'Resort', location: 'Lake Tahoe, CA', area: 'Palisades Tahoe · Olympic Valley', img: 'img/stays/lodge-bluebird.jpg', rating: 4.6, reviews: 233, saves: 380, addedDaysAgo: 16, price: P(379, 259, 239, 209), highlights: ['Golf in summer', 'Spa', 'Shuttle to the lifts'], cta: 'Book a room' },
  { id: 's20', name: 'Big Mountain Lofts', kind: 'Vacation rental', location: 'Whitefish, MT', area: 'Base Area · ski-in', img: 'img/stays/townhome-living.jpg', rating: 4.7, reviews: 72, saves: 350, addedDaysAgo: 7, price: P(520, 360, 330, 290), highlights: ['Ski-in / ski-out', 'Game room', 'Hot tub'], cta: 'Check availability' },
  { id: 's21', name: 'Silver King Suites', kind: 'Hotel', location: 'Winter Park, CO', area: 'Base Village', img: 'img/stays/lodge-lobby.jpg', rating: 4.5, reviews: 441, saves: 330, addedDaysAgo: 25, price: P(359, 239, 219, 199), highlights: ['Walk to the lifts', 'Outdoor pool', 'Kitchenettes'], cta: 'Book a room' },
  { id: 's22', name: 'Carrabassett Creek Cabin', kind: 'Cabin rental', location: 'Sugarloaf, ME', area: 'Carrabassett Valley', img: 'img/stays/cabin-forest.jpg', rating: 4.8, reviews: 39, saves: 300, addedDaysAgo: 13, price: P(410, 299, 355, 320), highlights: ['Sleeps 4', 'Creekside deck', 'Dog friendly'], cta: 'Check availability' },
  { id: 's23', name: 'Bend Base Camp', kind: 'Budget hotel', location: 'Bend, OR', area: 'Shuttle to Mt. Bachelor', img: 'img/stays/motel-lodge.jpg', rating: 4.1, reviews: 388, saves: 270, addedDaysAgo: 33, price: P(139, 99, 109, 89), highlights: ['Free breakfast', 'Gear storage', 'Bus stop'], cta: 'Book a room' },
  { id: 's24', name: 'Town Lift Suites', kind: 'Boutique hotel', location: 'Park City, UT', area: 'Historic Main Street', img: 'img/lodging-hotel.jpg', rating: 4.6, reviews: 254, saves: 240, addedDaysAgo: 10, price: P(309, 219, 239, 199), highlights: ['Next to Town Lift', 'Balconies', 'Ski storage'], cta: 'Book a room' },
]

// Featured stays per season (ids into stays)
export const featuredBySeason: Record<Season, string[]> = {
  winter: ['s1', 's2', 's3'],
  spring: ['s2', 's7', 's9'],
  summer: ['s3', 's6', 's10'],
  fall: ['s6', 's8', 's3'],
}

export const stayTypes = ['Any', 'Resort', 'Hotel', 'Boutique hotel', 'Vacation rental', 'Cabin rental', 'Condo', 'Budget hotel']

// Related reading from Outside's brands (real articles; our own photos as thumbnails)
export type Article = { source: string; title: string; dek: string; url: string; img: string; seasons: Season[] }
export const travelArticles: Article[] = [
  { source: 'SKI', title: 'Where to Stay in Park City—and the Best Deals to Book Right Now', dek: 'Hotels and condos by travel style: families, couples, budget and luxury.', url: 'https://www.skimag.com/ski-resort-life/lodging/lodging-guide-park-city-utah/', img: 'img/stays/lodge-skiin-dusk.jpg', seasons: ['winter', 'spring'] },
  { source: 'SKI', title: 'Everything I Wish I Knew Before Skiing Park City For The First Time', dek: 'How to tackle the U.S.\'s largest ski resort.', url: 'https://www.skimag.com/ski-resort-life/first-time-park-city/', img: 'img/article-park-city.jpg', seasons: ['winter', 'spring'] },
  { source: 'SKI', title: 'Where to Eat, Sleep, Drink, and Play in Park City, Utah', dek: 'A ski-town guide to Main Street and beyond.', url: 'https://www.skimag.com/ski-resort-life/lodging/ski-town-park-city-utah/', img: 'img/stays/hotel-mainstreet.jpg', seasons: ['winter', 'spring', 'summer', 'fall'] },
  { source: 'SKI', title: 'How to Find the Best Lodging Deals in Resort Towns', dek: 'Book early, stay a little farther out, and more ways to save.', url: 'https://www.skimag.com/ski-resort-life/lodging/why-ski-resort-lodging-has-gotten-so-expensive-and-how-to-find-the-best-deals/', img: 'img/stays/motel-lodge.jpg', seasons: ['winter', 'spring', 'fall'] },
  { source: 'Outside', title: 'My Hometown: Olympic Freeskier Joss Christensen on Park City, Utah', dek: 'A local Olympian\'s favorite spots in town.', url: 'https://www.outsideonline.com/adventure-travel/destinations/my-hometown-olympic-freeskier-joss-christensen-park-city-utah/', img: 'img/ski-ridge-sunrise.jpg', seasons: ['winter', 'spring', 'summer', 'fall'] },
  { source: 'SKI', title: 'Best Places to Stay in Deer Valley, Utah', dek: 'Where to stay on Park City\'s ski-only neighbor.', url: 'https://www.skimag.com/ski-resort-life/lodging/best-hotels-in-deer-valley/', img: 'img/stays/lodge-lobby.jpg', seasons: ['winter'] },
  { source: 'Trail Runner', title: 'Best in Dirt: Park City, UT', dek: 'High-altitude trails, races and local tips for runners.', url: 'https://www.trailrunnermag.com/destinations/northwest-destinations/best-in-dirt-park-city-ut/', img: 'img/stays/cabin-forest.jpg', seasons: ['summer', 'fall'] },
]
