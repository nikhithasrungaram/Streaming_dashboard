import { fetchMovieById } from '../../../lib/tmdb';
import Image from 'next/image';
import type { Movie } from '../../../types/movie';

export default async function MoviePage({ params }: { params: { id: string } }) {
  let movie: Movie | null = null;
  try {
    const data = await fetchMovieById(params.id);
    movie = data as Movie;
  } catch (err) {
    console.error('Failed to fetch movie detail', err);
  }

  if (!movie) {
    return <div className="max-w-4xl mx-auto px-4 py-8">Movie not found.</div>
  }

  const title = movie.title ?? movie.name ?? 'Untitled';
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : '';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-6">
        {poster && (
          <div className="w-full md:w-1/3">
            <Image src={poster} alt={title} width={500} height={750} className="rounded shadow-lg" />
          </div>
        )}
        <div className="flex-1">
          <h1 className="text-2xl font-bold">{title}</h1>
          <p className="mt-4 text-gray-200">{movie.overview}</p>
          <div className="mt-4 space-y-1 text-sm text-gray-300">
            <div>Release: {movie.release_date ?? 'Unknown'}</div>
            <div>Rating: {movie.vote_average ?? 'N/A'}</div>
          </div>
        </div>
      </div>
    </div>
  )
}

const API_KEY = process.env.TMDB_API_KEY;

const res = await fetch(
  `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`
);

const data = await res.json();

console.log(data);