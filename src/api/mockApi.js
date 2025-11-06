import axios from "axios";

/**
 * mockApi provides Promise-based methods that simulate remote API calls.
 * For demo we use localStorage. In production, replace with real endpoints via axios.
 */

const STORAGE_KEY = "vag_data_v1";

function ensureSeed() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seed = {
      artworks: [
        {
          id: "a1",
          title: "Sunset Over City",
          artist: "Riya Sharma",
          image: "https://picsum.photos/seed/a1/800/600",
          description: "Oil on canvas - city skyline at dusk.",
          price: 1200,
          likes: 23,
          category: "Landscape"
        },
        {
          id: "a2",
          title: "Blue Abstract",
          artist: "Kamal Verma",
          image: "https://picsum.photos/seed/a2/800/600",
          description: "Acrylic abstract with layered textures.",
          price: 800,
          likes: 12,
          category: "Abstract"
        }
      ],
      users: [
        { id: "u1", name: "Admin", role: "admin", email: "admin@vag.test" }
      ]
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
  }
}

ensureSeed();

function load() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
}

function save(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

/* Simulate network latency */
function delay(ms = 300) {
  return new Promise((res) => setTimeout(res, ms));
}

export const mockApi = {
  async fetchArtworks() {
    await delay(300);
    const data = load();
    return data.artworks || [];
  },
  async fetchArtworkById(id) {
    await delay(200);
    const data = load();
    return (data.artworks || []).find((a) => a.id === id);
  },
  async createArtwork(payload) {
    await delay(250);
    const data = load();
    const id = `a${Date.now()}`;
    const artwork = { id, likes: 0, ...payload };
    data.artworks = [artwork, ...(data.artworks || [])];
    save(data);
    return artwork;
  },
  async updateArtwork(id, updates) {
    await delay(200);
    const data = load();
    data.artworks = (data.artworks || []).map((a) => (a.id === id ? { ...a, ...updates } : a));
    save(data);
    return data.artworks.find((a) => a.id === id);
  },
  async deleteArtwork(id) {
    await delay(150);
    const data = load();
    data.artworks = (data.artworks || []).filter((a) => a.id !== id);
    save(data);
    return true;
  },
  // Minimal user login mock
  async login({ email }) {
    await delay(200);
    const data = load();
    let user = (data.users || []).find((u) => u.email === email);
    if (!user) {
      user = { id: `u${Date.now()}`, name: email.split("@")[0], email, role: "visitor" };
      data.users = [user, ...(data.users || [])];
      save(data);
    }
    return user;
  }
};
