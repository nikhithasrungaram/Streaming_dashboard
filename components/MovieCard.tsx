'use client';
import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '../types/movie';

export default function MovieCard({ movie }: { movie: Movie }) {
  const title = movie.title ?? movie.name ?? '';
  const poster = movie.poster_path ? `https://image.tmdb.org/t/p/w342${movie.poster_path}` : '/placeholder.png';

  return (
    <Link href={`/movie/${movie.id}`} className="block min-w-[140px] transform hover:scale-105 transition duration-200 ease-out" aria-label={title}>
      <div className="rounded overflow-hidden shadow-sm">
        <Image src={poster} alt={title} width={180} height={270} className="rounded" />
      </div>
      <div className="mt-2 text-sm truncate w-44">{title}</div>
    </Link>
  )
}
