import { useEffect, useMemo } from 'react'
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet'
import L from 'leaflet'
import { Amenity, Pin, categoryStyle, users } from '../data'

export type MapStyle = 'topo' | 'satellite'

const TOPO = 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
const SAT = 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
const PISTES = 'https://tiles.opensnowmap.org/pistes/{z}/{x}/{y}.png'

function avatarIcon(pin: Pin, selected: boolean) {
  const size = selected ? 54 : 40
  return L.divIcon({
    className: '',
    html: `<div class="pin-avatar${selected ? ' selected' : ''}" style="background-image:url(${users[pin.user].avatar})"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  })
}

function amenityIcon(a: Amenity) {
  const s = categoryStyle[a.cat]
  return L.divIcon({ className: '', html: `<div class="pin-amenity" style="background:${s.color}">${s.icon}</div>`, iconSize: [28, 28], iconAnchor: [14, 14] })
}

function FlyTo({ pin }: { pin?: Pin }) {
  const map = useMap()
  useEffect(() => { if (pin) map.flyTo([pin.lat, pin.lng], Math.max(map.getZoom(), 14), { duration: 0.6 }) }, [pin, map])
  return null
}

function Resize() {
  const map = useMap()
  useEffect(() => {
    const ro = new ResizeObserver(() => map.invalidateSize())
    ro.observe(map.getContainer())
    return () => ro.disconnect()
  }, [map])
  return null
}

export default function ResortMap({ style, pins, amenities, selectedId, onSelect, center, zoom = 13, interactive = true }: {
  style: MapStyle
  pins: Pin[]
  amenities: Amenity[]
  selectedId?: string
  onSelect?: (id: string) => void
  center?: [number, number]
  zoom?: number
  interactive?: boolean
}) {
  const selected = useMemo(() => pins.find(p => p.id === selectedId), [pins, selectedId])
  return (
    <MapContainer center={center ?? [40.645, -111.528]} zoom={zoom} scrollWheelZoom={interactive} zoomControl={interactive} dragging={interactive} attributionControl>
      {style === 'topo' ? (
        <TileLayer key="topo" url={TOPO} maxZoom={17} attribution='Map © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>, <a href="https://opentopomap.org">OpenTopoMap</a>' />
      ) : (
        <TileLayer key="sat" url={SAT} maxZoom={18} attribution="Imagery © Esri, Maxar, Earthstar Geographics" />
      )}
      <TileLayer url={PISTES} maxZoom={18} opacity={0.95} attribution='Pistes © <a href="https://www.opensnowmap.org">OpenSnowMap</a>' />
      <Resize />
      <FlyTo pin={selected} />
      {amenities.map(a => (
        <Marker key={a.id} position={[a.lat, a.lng]} icon={amenityIcon(a)}>
          <Tooltip direction="top" offset={[0, -12]}><b>{a.name}</b><br />{a.note}</Tooltip>
        </Marker>
      ))}
      {pins.map(p => (
        <Marker key={p.id} position={[p.lat, p.lng]} icon={avatarIcon(p, p.id === selectedId)} zIndexOffset={p.id === selectedId ? 1000 : 500}
          eventHandlers={{ click: () => onSelect?.(p.id) }}>
          <Tooltip direction="top" offset={[0, -22]}>{p.title}</Tooltip>
        </Marker>
      ))}
    </MapContainer>
  )
}
