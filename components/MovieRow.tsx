'use client';
import MovieCard from './MovieCard';
import type { Movie } from '../types/movie';

export default function MovieRow({ movies, categoryTitle }: { movies: Movie[]; categoryTitle: string }) {
  if (!movies || movies.length === 0) {
    return (
      <section>
        <h3 className="text-lg font-semibold mb-2">{categoryTitle}</h3>
        <div className="h-40 flex items-center justify-center text-sm text-gray-400">No items</div>
      </section>
    );
  }

  return (
    <section>
      <h3 className="text-lg font-semibold mb-2">{categoryTitle}</h3>
      <div className="flex gap-3 overflow-x-auto py-4 snap-x snap-mandatory">
        {movies.map((m) => (
          <div key={m.id} className="snap-start">
            <MovieCard movie={m} />
          </div>
        ))}
      </div>
    </section>
  )
}
