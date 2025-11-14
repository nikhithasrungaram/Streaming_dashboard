const BASE = 'https://api.themoviedb.org/3';
const API_KEY = process.env.TMDB_API_KEY;

async function fetchJson(url: string) {
  const res = await fetch(url);
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch ${url} - ${res.status} ${text}`);
  }
  return res.json();
}

export async function fetchPopular() {
  return fetchJson(`${BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
}

export async function fetchTopRated() {
  return fetchJson(`${BASE}/movie/top_rated?api_key=${API_KEY}&language=en-US&page=1`);
}

export async function fetchNowPlaying() {
  return fetchJson(`${BASE}/movie/now_playing?api_key=${API_KEY}&language=en-US&page=1`);
}

export async function fetchMovieById(id: string) {
  return fetchJson(`${BASE}/movie/${id}?api_key=${API_KEY}&language=en-US`);
}
