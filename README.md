# 🫶 NotLonely — Turn Loneliness Into Friendship

**No one should be alone. Everyone deserves at least one person.**

NotLonely is a friendship platform for people who feel lonely, heartbroken, new in
town, or just quietly invisible. It connects you with people who *understand*, and
lets you choose the kind of friendship that fits your life:

| Friendship style | Who it's for |
| --- | --- |
| 💬 **Online friends** | Late-night chats, good-morning texts, someone who always replies |
| 📍 **Nearby / offline friends** | Coffee, football, parties — meet real people close to you |
| 🤝 **Both online & offline** | Start chatting online, become real-life best friends |

## ✨ Features

- **"You came to the right place" hero** — rotating handwritten promise: loneliness
  becomes *an online best friend / someone nearby / a party plus-one…*
- **Friend Finder** with three modes (Online · Nearby · Both), search, and live
  "say hello" waves
- **Location awareness** — shows where every person is from, their distance from
  you, and highlights who you could actually meet this week (`use my location` via
  the browser Geolocation API)
- **Real stories** carousel from members whose loneliness became best friendship
- **Mental-health support banner** with free international helpline links
- Signature animations: floating hearts backdrop, two chat bubbles that "hug",
  heartbeat logo, scroll reveals, pulsing online dots — all respecting
  `prefers-reduced-motion`

## 🚀 Run it

```bash
npm install
npm run dev      # local development at http://localhost:5173
npm run build    # production bundle in dist/
```

## 🗂 Structure

```
src/
  App.jsx                     layout + scroll-reveal hook
  index.css                   design system (colors, animations)
  data/members.js             sample community + testimonials
  components/
    Navbar.jsx  Hero.jsx  HowItWorks.jsx
    FriendFinder.jsx          <- core matching UI
    Stories.jsx  SupportBanner.jsx  Footer.jsx  FloatingHearts.jsx
```

## Roadmap to production

1. Replace `src/data/members.js` with a backend (auth, profiles, matching).
2. Wire reverse-geocoding so "use my location" resolves the visitor's real city.
3. Add chat, safety verification, and meet-up group events.

Made with 💛 by people who were once lonely too.
