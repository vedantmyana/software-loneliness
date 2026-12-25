import { useMemo, useState } from 'react'
import { members } from '../data/members.js'

const MODES = [
  { key: 'all', label: 'Everyone', icon: '🌍' },
  { key: 'Online', label: 'Online friends', icon: '💬' },
  { key: 'Nearby', label: 'Nearby / offline', icon: '📍' },
  { key: 'Online + Nearby', label: 'Both online & offline', icon: '🤝' },
]

// Demo "current location". In production: geolocation API + reverse geocoding.
const HOME_CITY = 'Austin, TX'

function distanceLabel(km) {
  if (km <= 50) return `📍 ${km} km away — you could meet this week!`
  return `✈️ ${km.toLocaleString()} km away — perfect online friend`
}

export default function FriendFinder({ location, onLocationChange }) {
  const [mode, setMode] = useState('all')
  const [query, setQuery] = useState('')
  const [sent, setSent] = useState({})

  const myCity = location || HOME_CITY

  const list = useMemo(() => {
    return members
      .filter((m) => mode === 'all' || m.vibe === mode)
      .filter(
        (m) =>
          !query.trim() ||
          [m.name, m.city, m.country, m.bio, ...m.interests]
            .join(' ')
            .toLowerCase()
            .includes(query.toLowerCase()),
      )
      .sort((a, b) => a.distanceKm - b.distanceKm)
  }, [mode, query])

  return (
    <section className="section finder" id="find-friends">
      <div className="finder-head">
        <h2 className="section-title reveal">Find your people 👀</h2>
        <p className="section-sub reveal">
          You are browsing as{' '}
          <strong className="you-are-here">{myCity}</strong>{' '}
          <button
            className="link-btn"
            onClick={() => {
              if (navigator.geolocation) {
                navigator.geolocation.getCurrentPosition(
                  () => onLocationChange(HOME_CITY /* replace with reverse-geocoded city */),
                  () => onLocationChange(HOME_CITY),
                )
              } else {
                onLocationChange(HOME_CITY)
              }
            }}
          >
            📡 use my location
          </button>
        </p>
      </div>

      <div className="finder-controls reveal">
        <div className="mode-tabs" role="tablist">
          {MODES.map((m) => (
            <button
              key={m.key}
              role="tab"
              aria-selected={mode === m.key}
              className={`mode-tab ${mode === m.key ? 'active' : ''}`}
              onClick={() => setMode(m.key)}
            >
              <span aria-hidden="true">{m.icon}</span> {m.label}
            </button>
          ))}
        </div>
        <input
          className="search-input"
          type="search"
          placeholder="Search a city, interest, or vibe…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {mode !== 'Online' && (
        <p className="nearby-note reveal">
          🏘️ <strong>{list.filter((m) => m.distanceKm <= 50).length}</strong> friend
          {list.filter((m) => m.distanceKm <= 50).length === 1 ? '' : 's'} can meet up near{' '}
          <strong>{myCity}</strong> — yes, in real life.
        </p>
      )}

      <div className="card-grid">
        {list.map((m, i) => (
          <article
            key={m.id}
            className="friend-card reveal"
            style={{ transitionDelay: `${(i % 4) * 90}ms`, '--tint': m.color }}
          >
            <div className="fc-top">
              <div className="avatar-wrap">
                <div className="avatar" style={{ background: m.color }}>
                  {m.emoji}
                </div>
                <span className={`dot ${m.online ? 'online' : 'offline'}`} title={m.online ? 'Online now' : 'Away'} />
              </div>
              <div>
                <h3 className="fc-name">
                  {m.name}, {m.age}
                </h3>
                <p className="fc-city">
                  🌐 {m.city}, {m.country}
                </p>
              </div>
              <span className={`vibe-chip vibe-${m.vibe.replace(/ \+ /g, '-').toLowerCase()}`}>
                {m.vibe === 'Online + Nearby' ? '💬+📍 Online & Nearby' : m.vibe === 'Nearby' ? '📍 Nearby' : '💬 Online'}
              </span>
            </div>

            <p className="fc-mood">{m.mood}</p>
            <p className="fc-bio">{m.bio}</p>

            <div className="chips">
              {m.interests.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>

            <p className="fc-distance">{distanceLabel(m.distanceKm)}</p>

            <button
              className={`btn ${sent[m.id] ? 'btn-sent' : 'btn-primary'} btn-block`}
              disabled={sent[m.id]}
              onClick={() => {
                setSent((s) => ({ ...s, [m.id]: true }))
                setTimeout(() => setSent((s) => ({ ...s, [m.id]: false })), 2600)
              }}
            >
              {sent[m.id] ? 'Wave sent! They’ll smile 😊' : '👋 Say hello'}
            </button>
          </article>
        ))}
        {list.length === 0 && (
          <p className="empty-note">No one matches that yet — try another word. Someone like you joins every day 💛</p>
        )}
      </div>
    </section>
  )
}
