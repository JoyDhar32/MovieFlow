---

## 📽️ FlickFlow

**FlickFlow** is a sleek, responsive movie discovery app powered by the TMDb API and Appwrite. It helps users find movies and TV shows they’ll love — fast. With smart filters, cinematic UI, and dynamic routing, FlickFlow delivers a seamless browsing experience for film fans.

---

### 🚀 Features

- 🔍 **Search & Filter** by genre, rating, release year, and type (movie or series)
- 🎬 **Dynamic Movie Details** with hero image, overview, metadata, and external links
- 📈 **Trending Tracker** powered by Appwrite to monitor popular searches
- 🌓 **Dark-themed UI** built with Tailwind CSS for a modern, cinematic feel
- 🧭 **React Router** for smooth navigation between pages
- ⚙️ **Debounced Search** for optimized API calls
- 🧠 **Modular Components** for clean, scalable architecture

---

### 🛠️ Tech Stack

| Frontend     | Backend / Services        | Styling            |
| ------------ | ------------------------- | ------------------ |
| ReactJS      | Appwrite (search metrics) | Tailwind CSS       |
| React Router | TMDb API                  | Responsive Layout  |
| Vite         |                           | Gradient & Hero UI |

---

### 📦 Installation

```bash
git clone https://github.com/your-username/flickflow.git
cd flickflow
npm install
```

---

### 🧪 Environment Setup

Create a `.env` file in the root directory:

```env
VITE_TMDB_API_KEY=your_tmdb_v4_bearer_token
VITE_APPWRITE_ENDPOINT=https://your-appwrite-endpoint.com/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
```

---

### 🖥️ Run Locally

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

### 📁 Project Structure

```
src/
├── components/       # Reusable UI components (Search, Filters, MovieCard)
├── pages/            # Route-based views (Home, MovieDetails)
├── appwrite.js       # Appwrite integration
├── index.css         # Tailwind base styles
├── main.jsx          # Entry point with Router
```

---

### 📌 Attribution

This product uses the TMDb API but is not endorsed or certified by TMDb.  
All movie data and images are sourced from [The Movie Database (TMDb)](https://www.themoviedb.org/).

---

### 🧠 Future Enhancements

- 🎭 Cast & Crew section
- 📺 Trailer embeds
- 📍 Watch provider filters
- 🧵 Infinite scroll or pagination
- 📊 Search history & analytics dashboard

---
