"use client";
import { useEffect, useState } from "react";
import { Heart, MapPin, Plus, Trash2, Upload, X } from "lucide-react";

interface DevoteePost {
  id: string;
  author: string;
  location: string;
  category: "Temple Visit" | "Spiritual Experience" | "Festival Celebration" | "Reflection";
  title: string;
  story: string;
  photoUrl?: string;
  likes: number;
  date: string;
  isUserPost?: boolean;
}

const STORAGE_KEY = "sanatana-community-stories";

const SEED_POSTS: DevoteePost[] = [
  {
    id: "seed-1",
    author: "Ananya Reddy",
    location: "Tirumala, Andhra Pradesh",
    category: "Temple Visit",
    title: "Early Morning Suprabhatam Peace at Tirumala",
    story:
      "Waiting peacefully in the cool hill breeze before dawn, hearing 'Govinda Govinda' echo through the corridor made every bit of fatigue disappear. When the sanctum doors opened for darshan, my mind became completely still for the first time in months.",
    photoUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/960px-Tirumala_090615.jpg",
    likes: 48,
    date: "2026-11-18",
  },
  {
    id: "seed-2",
    author: "Karthik Sharma",
    location: "Varanasi, Uttar Pradesh",
    category: "Spiritual Experience",
    title: "Evening Ganga Aarti & Inner Silence",
    story:
      "Sitting on Dashashwamedh Ghat watching thousands of brass lamps reflect on Mother Ganga brought tears of quiet gratitude. Amid the bells, conch shells, and chanting, I realized peace isn't far away — it awakens whenever we truly slow down.",
    photoUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/02_Mahashivratree_festival.JPG/960px-02_Mahashivratree_festival.JPG",
    likes: 63,
    date: "2026-10-29",
  },
  {
    id: "seed-3",
    author: "Lakshmi Narayanan",
    location: "Hyderabad, Telangana",
    category: "Festival Celebration",
    title: "Our Family's First 108-Bead Ekadashi Sankalpam",
    story:
      "This month our whole family gathered with grandparents to chant 'Om Namo Narayanaya' together on Ekadashi evening, read one chapter of the Bhagavad Gita, and share warm fruits and payasam. Simple traditions create lifelong memories.",
    photoUrl: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/The_Rangoli_of_Lights.jpg/960px-The_Rangoli_of_Lights.jpg",
    likes: 37,
    date: "2026-12-05",
  },
];

export default function CommunityPage() {
  const [posts, setPosts] = useState<DevoteePost[]>(SEED_POSTS);
  const [likedIds, setLikedIds] = useState<string[]>([]);
  const [formOpen, setFormOpen] = useState(false);

  const [author, setAuthor] = useState("");
  const [location, setLocation] = useState("");
  const [category, setCategory] = useState<DevoteePost["category"]>("Temple Visit");
  const [title, setTitle] = useState("");
  const [story, setStory] = useState("");
  const [photoUrl, setPhotoUrl] = useState<string | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as DevoteePost[];
        if (Array.isArray(parsed) && parsed.length > 0) setPosts([...parsed, ...SEED_POSTS]);
      }
      const liked = localStorage.getItem(`${STORAGE_KEY}-likes`);
      if (liked) setLikedIds(JSON.parse(liked));
    } catch {
      // ignore
    }
  }, []);

  const persistUserPosts = (all: DevoteePost[]) => {
    try {
      const userOnly = all.filter((p) => p.isUserPost);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userOnly));
    } catch {
      setErrorMsg("Photo too large for browser storage. Try a smaller image (< 800 KB).");
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1_200_000) {
      setErrorMsg("Please choose a photo under 1.2 MB.");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setPhotoUrl(String(reader.result));
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !story.trim() || !author.trim()) {
      setErrorMsg("Please fill in your name, title, and story.");
      return;
    }
    const newPost: DevoteePost = {
      id: `user-${Date.now()}`,
      author: author.trim(),
      location: location.trim() || "India",
      category,
      title: title.trim(),
      story: story.trim(),
      photoUrl,
      likes: 1,
      date: new Date().toISOString().slice(0, 10),
      isUserPost: true,
    };
    const next = [newPost, ...posts];
    setPosts(next);
    persistUserPosts(next);

    setAuthor("");
    setLocation("");
    setTitle("");
    setStory("");
    setPhotoUrl(undefined);
    setErrorMsg(null);
    setFormOpen(false);
  };

  const toggleLike = (id: string) => {
    const already = likedIds.includes(id);
    const nextLikes = already ? likedIds.filter((x) => x !== id) : [...likedIds, id];
    setLikedIds(nextLikes);
    try {
      localStorage.setItem(`${STORAGE_KEY}-likes`, JSON.stringify(nextLikes));
    } catch {
      // ignore
    }
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: Math.max(0, p.likes + (already ? -1 : 1)) } : p))
    );
  };

  const deletePost = (id: string) => {
    const next = posts.filter((p) => p.id !== id);
    setPosts(next);
    persistUserPosts(next);
  };

  return (
    <div className="min-h-screen bg-theme-bg text-theme-text transition-colors duration-300">
      {/* Hero */}
      <div
        className="py-16 px-4 text-center"
        style={{
          background: "linear-gradient(135deg, #4A1C0A 0%, #833219 55%, #2B1D14 100%)",
        }}
      >
        <div className="max-w-3xl mx-auto space-y-4">
          <div className="text-5xl">🤝</div>
          <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.4]">
            Devotee Stories &amp; Temple Visits
          </h1>
          <p className="text-amber-200 text-sm md:text-base">
            Share your pilgrimage experiences, festival memories, reflections, and temple visit photos with our community.
          </p>
          <button
            onClick={() => setFormOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 text-stone-900 font-bold text-sm hover:bg-amber-300 transition-colors shadow-lg"
          >
            <Plus className="w-4 h-4" /> Share Your Story &amp; Photo
          </button>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 py-10 space-y-8">
        {/* Submission Modal */}
        {formOpen && (
          <div
            className="fixed inset-0 z-[105] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setFormOpen(false)}
          >
            <form
              onSubmit={handleSubmit}
              onClick={(e) => e.stopPropagation()}
              className="bg-theme-surface border border-theme-border rounded-3xl p-6 w-full max-w-xl max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-theme-text">Share Your Devotee Experience</h2>
                <button type="button" onClick={() => setFormOpen(false)} className="p-1 text-theme-muted hover:text-theme-accent">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your Name *"
                  className="px-4 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
                />
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  placeholder="Temple / City Visited"
                  className="px-4 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
                />
              </div>

              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as DevoteePost["category"])}
                className="w-full px-4 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              >
                <option value="Temple Visit">🛕 Temple Visit</option>
                <option value="Spiritual Experience">✨ Spiritual Experience</option>
                <option value="Festival Celebration">🪔 Festival Celebration</option>
                <option value="Reflection">🙏 Reflection</option>
              </select>

              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Story Title *"
                className="w-full px-4 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />

              <textarea
                rows={4}
                required
                value={story}
                onChange={(e) => setStory(e.target.value)}
                placeholder="Share what moved your heart, what temple rituals you witnessed, or advice for fellow devotees..."
                className="w-full px-4 py-2.5 rounded-xl bg-theme-bg border border-theme-border text-sm text-theme-text focus:outline-none focus:ring-2 focus:ring-theme-accent"
              />

              {/* Photo Upload */}
              <div className="space-y-2">
                <label className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-theme-bg border border-theme-border text-xs font-semibold text-theme-text cursor-pointer hover:border-theme-accent">
                  <Upload className="w-4 h-4 text-theme-accent" />
                  <span>{photoUrl ? "Change Photo" : "Upload Temple / Festival Photo (Optional)"}</span>
                  <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                </label>
                {photoUrl && (
                  <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-theme-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photoUrl} alt="Upload preview" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotoUrl(undefined)}
                      className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
              </div>

              {errorMsg && <p className="text-xs text-red-500 font-medium">{errorMsg}</p>}

              <p className="text-[11px] text-theme-muted">
                Posts and uploaded photos are currently saved directly in your browser (localStorage) — no account or login needed.
              </p>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-theme-accent text-theme-accent-text font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                Publish Story
              </button>
            </form>
          </div>
        )}

        {/* Stories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post) => {
            const liked = likedIds.includes(post.id);
            return (
              <article
                key={post.id}
                className="bg-theme-surface border border-theme-border rounded-2xl overflow-hidden flex flex-col shadow-sm hover:shadow-lg transition-shadow"
              >
                {post.photoUrl && (
                  <div className="aspect-[16/10] w-full overflow-hidden bg-stone-900">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={post.photoUrl}
                      alt={post.title}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-theme-bg border border-theme-border text-theme-accent font-semibold">
                      {post.category}
                    </span>
                    <span className="text-theme-muted">{post.date}</span>
                  </div>
                  <h2 className="font-bold text-lg text-theme-text leading-snug">{post.title}</h2>
                  <p className="text-sm text-theme-muted leading-relaxed flex-1">{post.story}</p>
                  <div className="pt-3 border-t border-theme-border flex items-center justify-between gap-2 text-xs">
                    <div className="min-w-0">
                      <div className="font-bold text-theme-text truncate">{post.author}</div>
                      <div className="text-[11px] text-theme-muted inline-flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 text-theme-accent shrink-0" />
                        {post.location}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        onClick={() => toggleLike(post.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full border font-semibold transition-colors ${
                          liked
                            ? "bg-rose-500/15 border-rose-500 text-rose-500"
                            : "bg-theme-bg border-theme-border text-theme-muted hover:text-rose-500"
                        }`}
                      >
                        <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
                        <span>{post.likes}</span>
                      </button>
                      {post.isUserPost && (
                        <button
                          onClick={() => deletePost(post.id)}
                          className="p-1.5 rounded-full text-theme-muted hover:text-red-500"
                          title="Delete post"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
