"use client";
import Link from "next/link";
import { ArrowRight, MapPin, Clock, Calendar } from "lucide-react";
import TempleImage from "@/components/ui/TempleImage";

const SCRIPTURES_CARDS = [
  {
    title: "The Four Vedas",
    href: "/scriptures?category=veda",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/1500-1200_BCE_Rigveda%2C_manuscript_page_sample_i%2C_Mandala_1%2C_Hymn_1_%28Sukta_1%29%2C_Adhyaya_1%2C_lines_1.1.1_to_1.1.9%2C_Sanskrit%2C_Devanagari.jpg/960px-1500-1200_BCE_Rigveda%2C_manuscript_page_sample_i%2C_Mandala_1%2C_Hymn_1_%28Sukta_1%29%2C_Adhyaya_1%2C_lines_1.1.1_to_1.1.9%2C_Sanskrit%2C_Devanagari.jpg",
    summary: "Rigveda, Yajurveda, Samaveda, and Atharvaveda — humanity's oldest revealed hymns celebrating cosmic order, nature, and sacred ritual.",
    teaching: "Truth is One; the wise express it in many ways (Ekam Sat Vipra Bahudha Vadanti).",
  },
  {
    title: "Upanishads",
    href: "/scriptures?category=upanishad",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Guru_and_DiscipleI.jpg/960px-Guru_and_DiscipleI.jpg",
    summary: "Philosophical dialogues at the heart of Vedanta inquiring deeply into consciousness, the Self (Atman), and ultimate reality (Brahman).",
    teaching: "Tat Tvam Asi (That Thou Art) — the divine essence shines within every being.",
  },
  {
    title: "Bhagavad Gita",
    href: "/scriptures/bhagavad-gita",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/BhagavadGita-19th-century-Illustrated-Sanskrit-Chapter_1.20.21.jpg/960px-BhagavadGita-19th-century-Illustrated-Sanskrit-Chapter_1.20.21.jpg",
    summary: "700 timeless verses spoken by Lord Krishna to Arjuna on the battlefield of Kurukshetra — a practical manual for dharma and inner equanimity.",
    teaching: "Perform your righteous duty without selfish attachment to its fruits.",
  },
  {
    title: "Ramayana",
    href: "/scriptures/valmiki-ramayana",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c2/R%C4%81ma_slays_R%C4%81va%E1%B9%87a.png/960px-R%C4%81ma_slays_R%C4%81va%E1%B9%87a.png",
    summary: "Sage Valmiki's eternal epic chronicling the life of Sri Rama, Mata Sita, Lakshmana, and Hanuman — illustrating ideal conduct and devotion.",
    teaching: "Righteousness (Dharma) always triumphs over arrogance and falsehood.",
  },
  {
    title: "Mahabharata",
    href: "/scriptures/mahabharata",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/8/81/Kurukshetra.jpg",
    summary: "The world's longest epic by Sage Vyasa, weaving the Pandava–Kaurava saga with deep reflections on justice, ethics, statecraft, and human nature.",
    teaching: "Yato Dharmastato Jayah — where there is Dharma, there is victory.",
  },
  {
    title: "The 18 Puranas",
    href: "/scriptures?category=purana",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/Page_of_Text%2C_Folio_from_a_Bhagavata_Purana_%28Ancient_Stories_of_the_Lord%29_LACMA_M.82.62.1_%281_of_2%29.jpg/960px-Page_of_Text%2C_Folio_from_a_Bhagavata_Purana_%28Ancient_Stories_of_the_Lord%29_LACMA_M.82.62.1_%281_of_2%29.jpg",
    summary: "Vivid sacred narratives (Bhagavata, Vishnu, Shiva, Devi Bhagavata & more) teaching cosmology, devotion, ethics, and pilgrimage traditions.",
    teaching: "Loving devotion (Bhakti), humility, and remembrance purify the heart.",
  },
];

const GODS_CARDS = [
  {
    id: "brahma",
    name: "Lord Brahma",
    href: "/gods/brahma",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Brahma%2C_dal_soffitto_del_tempio_di_huchchappaiyya_gudi%2C_aihole_%28balgakot%29%2C_karnataka%2C_VII_secolo_%28cropped%29.jpg/960px-Brahma%2C_dal_soffitto_del_tempio_di_huchchappaiyya_gudi%2C_aihole_%28balgakot%29%2C_karnataka%2C_VII_secolo_%28cropped%29.jpg",
    story: "Creator of the cosmos in the Trimurti, emerging from a lotus rising from Vishnu's navel to reveal the four Vedas.",
    mantra: "Om Brahmane Namah",
    festival: "Kartik Purnima (Pushkar)",
  },
  {
    id: "vishnu",
    name: "Lord Vishnu",
    href: "/gods/vishnu",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Vishnu_from_Gita_Govinda.jpg/960px-Vishnu_from_Gita_Govinda.jpg",
    story: "Preserver of cosmic order who descends in avatars like Rama, Krishna, and Narasimha whenever Dharma declines.",
    mantra: "Om Namo Narayanaya",
    festival: "Vaikunta Ekadashi",
  },
  {
    id: "shiva",
    name: "Lord Shiva",
    href: "/gods/shiva",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Bangalore_Shiva.jpg/960px-Bangalore_Shiva.jpg",
    story: "The auspicious transformer (Adiyogi) meditating atop Mount Kailash, dancing the cosmic Tandava of renewal.",
    mantra: "Om Namah Shivaya",
    festival: "Maha Shivaratri",
  },
  {
    id: "ganesha",
    name: "Lord Ganesha",
    href: "/gods/ganesha",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/64/Ganesha_Basohli_miniature_circa_1730_Dubost_p73.jpg/960px-Ganesha_Basohli_miniature_circa_1730_Dubost_p73.jpg",
    story: "Beloved remover of obstacles and scribe of the Mahabharata, honoured first before every puja and new beginning.",
    mantra: "Om Gam Ganapataye Namah",
    festival: "Ganesh Chaturthi",
  },
  {
    id: "durga",
    name: "Goddess Durga",
    href: "/gods/durga",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/IMG_1697_Durga_Temple.jpg/960px-IMG_1697_Durga_Temple.jpg",
    story: "Invincible Divine Mother riding a lion who defeated Mahishasura to restore peace and cosmic harmony.",
    mantra: "Om Dum Durgayei Namah",
    festival: "Sharad Navaratri / Dasara",
  },
  {
    id: "lakshmi",
    name: "Goddess Lakshmi",
    href: "/gods/lakshmi",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Raja_Ravi_Varma%2C_Goddess_Lakshmi%2C_1896.jpg/960px-Raja_Ravi_Varma%2C_Goddess_Lakshmi%2C_1896.jpg",
    story: "Born during the Samudra Manthan, she bestows auspiciousness, prosperity, grace, and inner abundance.",
    mantra: "Om Shreem Mahalakshmyei Namah",
    festival: "Deepavali / Varalakshmi Vratam",
  },
  {
    id: "saraswati",
    name: "Goddess Saraswati",
    href: "/gods/saraswati",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/1/12/Saraswati.jpg",
    story: "Serene Goddess of wisdom, learning, music, and arts seated on a white lotus with her sacred veena.",
    mantra: "Om Aim Saraswatyai Namah",
    festival: "Vasant Panchami",
  },
  {
    id: "hanuman",
    name: "Lord Hanuman",
    href: "/gods/hanuman",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Hanuman_Statue_at_Sidhheshwar_Temple%2C_Chhindwara%2C_MP.jpg/960px-Hanuman_Statue_at_Sidhheshwar_Temple%2C_Chhindwara%2C_MP.jpg",
    story: "Boundless emblem of strength, courage, and selfless devotion who leaped across the ocean to aid Sri Rama.",
    mantra: "Om Hanumate Namah",
    festival: "Hanuman Jayanti",
  },
];

const FESTIVALS_CARDS = [
  {
    title: "Diwali (Deepavali)",
    href: "/festivals/deepavali",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/The_Rangoli_of_Lights.jpg/960px-The_Rangoli_of_Lights.jpg",
    date: "Kartika Amavasya (Oct–Nov)",
    story: "Celebrates Sri Rama's joyful return to Ayodhya and Goddess Lakshmi's blessings of light over darkness.",
    howTo: "Light earthen diyas, draw rangoli, perform Lakshmi–Ganesha puja, share sweets & prayers.",
  },
  {
    title: "Navaratri (Dasara)",
    href: "/festivals/navaratri",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Shardiya_Navratri_Festival_in_Pune_2020.jpg/960px-Shardiya_Navratri_Festival_in_Pune_2020.jpg",
    date: "Ashwin Shukla Pratipada–Navami",
    story: "Nine sacred nights honoring Goddess Durga's nine forms culminating in Vijayadashami victory of good over evil.",
    howTo: "Recite Devi Mahatmyam / Lalita Sahasranamam, offer kumkum & flowers, observe vratam & garba/kolu.",
  },
  {
    title: "Maha Shivaratri",
    href: "/festivals/maha-shivaratri",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/02_Mahashivratree_festival.JPG/960px-02_Mahashivratree_festival.JPG",
    date: "Phalguna/Magha Krishna Chaturdashi",
    story: "The great night of Lord Shiva celebrating the divine union of Shiva and Parvati and the Tandava of creation.",
    howTo: "Fast through the day, perform night-long Rudrabhishekam with bilva leaves, chant Om Namah Shivaya.",
  },
  {
    title: "Krishna Janmashtami",
    href: "/festivals/krishna-janmashtami",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/0/07/Yesoda-krishna.jpg",
    date: "Shravana/Bhadrapada Krishna Ashtami",
    story: "Marks the miraculous midnight birth of Lord Krishna in Mathura to protect Dharma and uplift humanity.",
    howTo: "Observe fasting until midnight, sing bhajans, offer makhan-mishri & cradle Bala Krishna.",
  },
  {
    title: "Ugadi",
    href: "/festivals/ugadi",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg/960px-A_Happy_Ugadi_puja_tray_Telugu_Hindu_New_Year_Vaisakhi.jpg",
    date: "Chaitra Shukla Pratipada (Mar–Apr)",
    story: "Traditional New Year of Telugu and Kannada communities marking the dawn of cosmic creation by Lord Brahma.",
    howTo: "Oil bath, mango-leaf toranam, taste 6-flavour Ugadi Pachadi & listen to Panchanga Shravanam.",
  },
  {
    title: "Makar Sankranti",
    href: "/festivals/makar-sankranti",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/5/53/Photo_of_makar_sankranti_devootees.jpg",
    date: "14–15 January (Uttarayana)",
    story: "Joyful harvest festival celebrating the Sun's northward journey (Uttarayana) symbolizing prosperity and renewal.",
    howTo: "Holy river dip, Surya Arghya, share sesame-jaggery sweets, rangoli, and gratitude to nature.",
  },
];

const TEMPLES_YATRAS_CARDS = [
  {
    title: "12 Jyotirlingas",
    href: "/culture/jyotirlingas",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Somanath_mandir_%28cropped%29.jpg/960px-Somanath_mandir_%28cropped%29.jpg",
    location: "Pan-India (Gujarat to Tamil Nadu)",
    timings: "Varies by shrine (~4:00 AM – 10:00 PM)",
    history: "The 12 sacred shrines where Lord Shiva appeared as an infinite pillar of cosmic light.",
  },
  {
    title: "Char Dham Yatra",
    href: "/culture/char-dham",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Badrinath_Temple_%2C_Uttarakhand.jpg/960px-Badrinath_Temple_%2C_Uttarakhand.jpg",
    location: "Badrinath, Dwarka, Puri, Rameswaram",
    timings: "Badrinath seasonal; others year-round",
    history: "Four sacred corners of India established by Adi Shankaracharya in the 8th century CE.",
  },
  {
    title: "51 Shakti Peethas",
    href: "/culture/shakti-peethas",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/48/Kamakhya_Temple_-_DEV_8829.jpg/960px-Kamakhya_Temple_-_DEV_8829.jpg",
    location: "India, Nepal, Bangladesh, Sri Lanka, Pakistan",
    timings: "Varies by shrine (typically dawn – night)",
    history: "Revered seats of Divine Mother Shakti where sacred relics of Goddess Sati descended.",
  },
  {
    title: "108 Divya Desams",
    href: "/culture/divya-desams",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/Ranganathaswamy_temple_tiruchirappalli.jpg/960px-Ranganathaswamy_temple_tiruchirappalli.jpg",
    location: "Tamil Nadu, Kerala, Andhra, North India",
    timings: "Typically 6:00 AM – 9:00 PM",
    history: "108 sacred Vishnu shrines glorified by the 12 Alvar saints in the Nalayira Divya Prabandham.",
  },
  {
    title: "Tirumala Venkateswara",
    href: "/temples/tirumala",
    imageUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg",
    location: "Tirupati, Andhra Pradesh",
    timings: "3:00 AM – ~1:00 AM (TTD schedule)",
    history: "World's most visited pilgrimage shrine expanded by Pallava, Chola, and Vijayanagara kings.",
  },
  {
    title: "Kashi Vishwanath",
    href: "/temples/kashi-vishwanath",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/f/ff/Kashi_Vishwanath.jpg",
    location: "Varanasi, Uttar Pradesh",
    timings: "2:30 AM – 11:00 PM daily",
    history: "Current temple rebuilt in 1780 CE by Ahilya Bai Holkar with gold domes by Ranjit Singh.",
  },
];

function SectionHeader({
  badge,
  title,
  subtitle,
  href,
  cta,
}: {
  badge: string;
  title: string;
  subtitle: string;
  href: string;
  cta: string;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
      <div>
        <span className="inline-block bg-theme-surface border border-theme-border text-theme-accent text-xs font-semibold px-3 py-1 rounded-full mb-3">
          {badge}
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-theme-text leading-[1.45]">
          {title}
        </h2>
        <p className="text-theme-muted text-sm md:text-base mt-1.5 max-w-2xl">
          {subtitle}
        </p>
      </div>
      <Link
        href={href}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-theme-accent hover:underline whitespace-nowrap"
      >
        {cta} <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}

export default function SacredHeritageSections() {
  return (
    <div className="bg-theme-bg transition-colors duration-300">
      {/* 1. Scriptures */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <SectionHeader
            badge="📜 Sacred Texts"
            title="Scriptures of Sanatana Dharma"
            subtitle="Vedas, Upanishads, Bhagavad Gita, Ramayana, Mahabharata, and Puranas — each with summary and key teachings."
            href="/scriptures"
            cta="Explore All Scriptures"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SCRIPTURES_CARDS.map((s) => (
              <Link
                key={s.title}
                href={s.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={s.imageUrl}
                    alt={s.title}
                    emoji="📜"
                    position="center"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-xl drop-shadow">
                    {s.title}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-3">
                  <p className="text-xs text-theme-muted leading-relaxed">{s.summary}</p>
                  <div className="bg-theme-bg border-l-4 border-theme-accent-secondary pl-3 py-2 pr-2 rounded-r-lg text-xs text-theme-text mt-auto">
                    <strong className="text-theme-accent-secondary block mb-0.5">Key Teaching</strong>
                    {s.teaching}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Gods & Goddesses */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <SectionHeader
            badge="🙏 Divine Manifestations"
            title="Gods & Goddesses"
            subtitle="Explore the Trimurti, Tridevi, and beloved deities with their stories, sacred mantras, and festivals."
            href="/gods"
            cta="View All Deities"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {GODS_CARDS.map((g) => (
              <Link
                key={g.id}
                href={g.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={g.imageUrl}
                    alt={g.name}
                    emoji="🕉️"
                    position="top"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <h3 className="absolute bottom-2.5 left-3.5 right-3.5 text-white font-bold text-lg drop-shadow">
                    {g.name}
                  </h3>
                </div>
                <div className="p-4 flex-1 flex flex-col space-y-2 text-xs">
                  <p className="text-theme-muted leading-relaxed line-clamp-2">{g.story}</p>
                  <div className="bg-theme-bg border border-theme-border rounded-lg px-2.5 py-1.5 text-theme-accent font-medium mt-auto">
                    🕉️ {g.mantra}
                  </div>
                  <div className="text-theme-muted flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-theme-accent-secondary shrink-0" />
                    <span className="truncate">{g.festival}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Festivals */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <SectionHeader
            badge="🪔 Sacred Celebrations"
            title="Major Hindu Festivals"
            subtitle="Stories, traditional lunar dates, and how each festival is celebrated across Bharat."
            href="/festivals"
            cta="All Festival Guides"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FESTIVALS_CARDS.map((f) => (
              <Link
                key={f.title}
                href={f.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={f.imageUrl}
                    alt={f.title}
                    emoji="🪔"
                    position="upper"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-sm text-amber-200 text-[11px] font-medium px-2.5 py-0.5 rounded-full">
                    {f.date}
                  </div>
                  <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-xl drop-shadow">
                    {f.title}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-2.5 text-xs">
                  <p className="text-theme-muted leading-relaxed">{f.story}</p>
                  <div className="pt-2 border-t border-theme-border/60 mt-auto text-theme-text leading-relaxed">
                    <strong className="text-theme-accent">How to celebrate:</strong> {f.howTo}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Temples & Yatras */}
      <section className="py-16 border-t border-theme-border/60">
        <div className="max-w-screen-xl mx-auto px-4">
          <SectionHeader
            badge="🛕 Sacred Circuits"
            title="Temples & Yatras"
            subtitle="Jyotirlingas, Char Dham, Shakti Peethas, Divya Desams, and iconic temples with history, location, and timings."
            href="/temples"
            cta="Explore All Temples"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEMPLES_YATRAS_CARDS.map((t) => (
              <Link
                key={t.title}
                href={t.href}
                className="group bg-theme-surface border border-theme-border rounded-2xl overflow-hidden hover:border-theme-accent hover:shadow-xl transition-all flex flex-col"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-theme-bg">
                  <TempleImage
                    src={t.imageUrl}
                    alt={t.title}
                    emoji="🛕"
                    position="upper"
                    className="w-full h-full group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <h3 className="absolute bottom-3 left-4 right-4 text-white font-bold text-xl drop-shadow">
                    {t.title}
                  </h3>
                </div>
                <div className="p-5 flex-1 flex flex-col space-y-2 text-xs">
                  <p className="text-theme-muted leading-relaxed">{t.history}</p>
                  <div className="pt-2 border-t border-theme-border/60 mt-auto space-y-1 text-theme-muted">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-theme-accent shrink-0" />
                      <span className="truncate">{t.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-theme-accent-secondary shrink-0" />
                      <span className="truncate">{t.timings}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
