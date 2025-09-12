# Movie Discovery App

A modern React movie discovery application that helps you find movies without the hassle. Built with Vite and React, featuring debounced search, popular movie browsing, and search analytics tracking with Appwrite database integration.

## 🚀 Getting Started

1. **Clone and install:**
```bash
git clone https://github.com/pranavpathak08/movie-app.git
cd movie-app
npm install
```

2. **Setup environment variables:**
Create a `.env` file in the root directory:
```env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
```

3. **Run the application:**
```bash
npm run dev
```

**Prerequisites:**
- Get TMDB API key from [themoviedb.org](https://www.themoviedb.org/settings/api)
- Setup Appwrite project at [appwrite.io](https://appwrite.io/) with a database collection for search metrics

Built with ❤️ by [Pranav Pathak](https://github.com/pranavpathak08)
