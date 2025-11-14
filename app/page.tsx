import { fetchPopular, fetchTopRated, fetchNowPlaying } from '../lib/tmdb';
import HeroBanner from '../components/HeroBanner';
import MovieRow from '../components/MovieRow';
import type { Movie } from '../types/movie';

export default async function HomePage() {
  let popular = [] as Movie[];
  let topRated = [] as Movie[];
  let nowPlaying = [] as Movie[];

  try {
    const [popularRes, topRes, nowRes] = await Promise.all([
      fetchPopular(),
      fetchTopRated(),
      fetchNowPlaying(),
    ]);
    popular = popularRes.results ?? [];
    topRated = topRes.results ?? [];
    nowPlaying = nowRes.results ?? [];
  } catch (err) {
    // Server components can render fallback UI when fetch fails.
    console.error('TMDB fetch error:', err);
  }

  const hero = popular[0];

  return (
    <div className="max-w-6xl mx-auto px-4">
      {hero ? <HeroBanner movie={hero} /> : (
        <div className="h-72 md:h-96 bg-gray-800 rounded flex items-center justify-center">No hero available</div>
      )}
      <section className="mt-8 space-y-8">
        <MovieRow movies={popular} categoryTitle="Popular" />
        <MovieRow movies={nowPlaying} categoryTitle="Now Playing" />
        <MovieRow movies={topRated} categoryTitle="Top Rated" />
      </section>
    </div>
  )
}
