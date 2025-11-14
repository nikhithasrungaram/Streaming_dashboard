'use client';
import Image from 'next/image';
import Link from 'next/link';
import type { Movie } from '../types/movie';

export default function HeroBanner({ movie }: { movie: Movie }) {
  const title = movie.title ?? movie.name ?? 'Untitled';
  const backdrop = movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : '';

  return (
    <section className="relative h-72 md:h-96 rounded overflow-hidden shadow-lg">
      {backdrop ? (
        <Image src={backdrop} alt={title} fill priority style={{ objectFit: 'cover' }} />
      ) : (
        <div className="absolute inset-0 bg-gray-700" />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      <div className="absolute bottom-6 left-6 max-w-xl">
        <h2 className="text-2xl md:text-4xl font-extrabold">{title}</h2>
        <p className="max-w-xl mt-2 text-sm md:text-base line-clamp-3">{movie.overview}</p>
        <div className="mt-4">
          <Link href={`/movie/${movie.id}`} className="inline-block bg-white text-black px-4 py-2 rounded font-medium">View Details</Link>
        </div>
      </div>
    </section>
  )
}
