# 🕉️ SANATANA — Discover Hindu Culture & Heritage

> *"Sanatana Dharma is not just something to know. It is a heritage to understand, a wisdom to experience, and a culture to pass on to future generations."*

A premium, production-ready web platform dedicated to Hindu culture, Sanatana Dharma, Indian traditions, spirituality, festivals, deities, ancient stories, temples, rituals, and Hindu heritage.

---

## 🚀 Getting Started

```bash
cd sanatana
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Production Build
```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Homepage
│   ├── layout.tsx              # Root layout (Navbar + Footer)
│   ├── not-found.tsx           # 404 page
│   ├── gods/                   # Gods & Goddesses library
│   │   ├── page.tsx            # All deities listing
│   │   └── [id]/page.tsx       # Individual deity profile
│   ├── festivals/              # Complete festival guide
│   │   ├── page.tsx            # Festival calendar & listing
│   │   └── [id]/page.tsx       # Individual festival page
│   ├── panchangam/             # Hindu Calendar & Panchangam
│   │   ├── page.tsx            # Today's Panchangam
│   │   ├── calendar/page.tsx   # Monthly calendar view
│   │   └── muhurtam/page.tsx   # Auspicious timings
│   ├── scriptures/             # Sacred scriptures library
│   │   ├── page.tsx            # All scriptures
│   │   └── [id]/page.tsx       # Individual scripture (Gita chapters + verses)
│   ├── stories/                # Hindu stories & mythology
│   │   ├── page.tsx            # Stories listing
│   │   └── [id]/page.tsx       # Individual story page
│   ├── temples/                # Temple directory
│   │   ├── page.tsx            # All temples + Jyotirlingas
│   │   └── [id]/page.tsx       # Individual temple page
│   ├── puja-guides/            # Puja & ritual guides
│   │   ├── page.tsx            # All puja guides
│   │   └── [id]/page.tsx       # Step-by-step puja procedure
│   ├── culture/                # Hindu traditions & culture
│   │   ├── page.tsx            # Culture overview
│   │   ├── daily-wisdom/       # Daily shlokas & teachings
│   │   └── [id]/page.tsx       # Individual culture topic
│   ├── search/page.tsx         # Global search
│   └── profile/page.tsx        # User profile & settings
│
├── components/
│   ├── home/                   # Homepage sections
│   │   ├── HeroSection.tsx     # Cinematic hero with search
│   │   ├── TodaysPanchangam.tsx # Daily Panchangam cards
│   │   ├── ExploreCategories.tsx # 12 category cards
│   │   └── FeaturedSection.tsx  # Deity/Festival/Story of week
│   ├── layout/
│   │   ├── Navbar.tsx          # Responsive navbar + dropdowns
│   │   └── Footer.tsx          # Full footer with links
│   └── ui/
│       └── OmDivider.tsx       # Decorative Om divider
│
├── lib/                        # Data & utility libraries
│   ├── deities-data.ts         # 20 deities with full profiles
│   ├── festivals-data.ts       # 12 major festivals with complete guides
│   ├── scriptures-data.ts      # Bhagavad Gita (all 18 chapters) + 12 scriptures
│   ├── stories-data.ts         # 8 stories with full text
│   ├── panchangam.ts           # Astronomical Panchangam calculations
│   └── languages.ts            # 10 language definitions
│
├── store/
│   └── useStore.ts             # Zustand global state (language, location, bookmarks)
│
└── types/
    └── index.ts                # TypeScript interfaces for all entities
```

---

## ✨ Features Implemented

### 🙏 Gods & Goddesses Library
- **20 deities** with complete profiles: Trimurti, Tridevi, and major deities
- Full information: description, significance, origin, family, avatars, symbols, mantras, teachings, festivals, temples
- Category filters: Trimurti, Tridevi, Major Deities
- Full-text search across names (English, Hindi, Telugu)
- Dynamic routes for every deity: `/gods/[id]`

### 🪔 Hindu Festival Guide
- **12 major festivals** with comprehensive guides
- Each festival includes: significance, tithi, puja steps, puja items, regional celebrations, do's & don'ts, mantras, stories
- Category filters: Major, Vaishnava, Solar/Harvest, New Year, Spring, Cultural, Spiritual
- Dynamic date disclaimer (never hardcodes future dates)
- Dynamic routes: `/festivals/[id]`

### 📅 Hindu Calendar & Panchangam
- **Real astronomical calculations**: Tithi, Nakshatra, Yoga, Karana, Vara, Masa, Ritu, Ayana, Samvatsara
- **Location-based** calculations for 13 cities (default: Hyderabad)
- Sunrise/Sunset calculation per location
- Rahu Kalam, Abhijit Muhurtham display
- Special indicators for Ekadashi, Purnima, Amavasya
- **Monthly calendar view** with Tithi/Nakshatra per day
- **Muhurtam guide** with day-wise Rahu Kalam table
- Date picker for any historical/future date

### 📖 Sacred Scriptures Library
- **Bhagavad Gita** — All 18 chapters with summaries, key teachings, and selected verses
- Featured verses with Sanskrit, transliteration, Telugu meaning, Hindi meaning, English meaning, and explanation
- Includes: 4 Vedas, Upanishads, Ramayana, Mahabharata, 3 Puranas
- Category filters: Veda, Upanishad, Itihasa, Purana, Gita

### 📚 Hindu Stories & Mythology
- **8 complete stories** with full narrative text
- Stories from: Ganesha, Vishnu/Narasimha, Shiva, Krishna, Hanuman, Mahabharata
- Each story includes: characters, moral, spiritual significance, source scripture
- Children-friendly filter
- Category filtering

### 🔍 Global Search
- Searches across deities, festivals, stories, and scriptures simultaneously
- Quick-search suggestions
- Results grouped by category

### 🗺️ Responsive Navigation
- Full dropdown menus for all major sections
- Language selector (10 languages)
- Dark/light mode toggle
- Mobile hamburger menu
- Global search from navbar

### 🏛️ Additional Pages
- **Temples** — 15 famous temples + 12 Jyotirlinga display
- **Puja Guides** — Daily puja, Ganesh puja, Lakshmi puja with step-by-step procedures
- **Culture** — Hindu philosophy, symbols, Char Dham, Jyotirlingas, Yoga paths
- **Daily Wisdom** — Bhagavad Gita verses, Upanishad Mahavakyas, Dharma teachings
- **User Profile** — Language preference, location, bookmarks (UI ready)

---

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16.5 (App Router) |
| Language | TypeScript 5 |
| React | React 19.3 |
| Styling | Tailwind CSS 3.4 |
| State | Zustand 5 |
| Icons | Lucide React |
| Fonts | Google Fonts (Noto Serif Indic scripts) |
| Build | Turbopack |

---

## 🌐 Supported Languages (UI Ready)

| Code | Language | Script |
|------|----------|--------|
| en | English | Latin |
| te | Telugu | తెలుగు |
| hi | Hindi | हिन्दी |
| ta | Tamil | தமிழ் |
| kn | Kannada | ಕನ್ನಡ |
| ml | Malayalam | മലയാളം |
| mr | Marathi | मराठी |
| gu | Gujarati | ગુજરાતી |
| bn | Bengali | বাংলা |
| sa | Sanskrit | संस्कृतम् |

---

## 📈 Scale & Next Steps

### To extend the platform:

**Database (Supabase/PostgreSQL)**
- Move deities, festivals, stories, scriptures to database
- Enable full CMS/admin panel (see Section 19 of spec)
- Add user authentication (Supabase Auth)
- Bookmarks, reminders, recently viewed

**Panchangam API**
- Integrate Drik Panchang API or Astro-Seek API for precise calculations
- Moonrise/moonset times
- Multiple regional Panchangam conventions

**Translation**
- Integrate Google Cloud Translation API or DeepL
- Store multilingual content with language identifiers
- Side-by-side Sanskrit translation with word-by-word meaning

**Content Expansion**
- Complete all 300+ deities
- All 33 major festivals
- All 18 Mahapuranas
- All 108 Divya Desams, 51 Shakti Peethas
- Complete Ramayana and Mahabharata story library
- Audio mantras and pronunciation guides

**AI Assistant**
- Fine-tuned LLM on verified Hindu scripture corpus
- Source-aware answers with scripture references
- Multilingual support
- Clear labeling of tradition vs. historical fact

---

## 📌 Content Accuracy Notice

This platform presents Hindu traditions from multiple traditions and regional perspectives. Customs vary significantly across sampradayas, regions, and families. Content is for educational purposes. For religious rituals and ceremonies, please follow your family traditions and consult qualified priests. We do not present any single tradition as universally authoritative.

---

*Made with ❤️ for Bharat — Jai Hind 🇮🇳*
