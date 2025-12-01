import React, { useRef, useState, ReactNode } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '../types';
import { MovieCard } from './MovieCard';

interface ContentRowProps {
  title: string;
  movies: Movie[];
  onMovieClick: (movie: Movie) => void;
  variant?: 'portrait' | 'landscape';
  icon?: ReactNode;
}

export const ContentRow: React.FC<ContentRowProps> = ({ title, movies, onMovieClick, variant = 'portrait', icon }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? rowRef.current.scrollLeft - clientWidth / 2
        : rowRef.current.scrollLeft + clientWidth / 2;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="py-6 md:py-8 pl-4 md:pl-12 space-y-4 group/row"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between pr-4 md:pr-12 mb-4">
        <h2 className="text-xl md:text-2xl font-bold text-gray-100 flex items-center gap-3 tracking-tight">
          {icon && <span className="text-white">{icon}</span>}
          {title}
          <ChevronRight className="w-5 h-5 opacity-0 group-hover/row:opacity-100 group-hover/row:translate-x-1 transition-all text-gray-400" />
        </h2>
      </div>

      <div className="relative group">
        <button 
          onClick={() => scroll('left')}
          className={`absolute top-0 bottom-0 left-0 z-20 bg-gradient-to-r from-black via-black/60 to-transparent w-16 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 ${isHovered ? 'md:opacity-100' : ''}`}
        >
          <ChevronLeft className="w-10 h-10 text-white drop-shadow-lg" />
        </button>

        <div 
          ref={rowRef}
          className="flex space-x-4 md:space-x-6 overflow-x-scroll no-scrollbar scroll-smooth pr-12 pb-8"
        >
          {movies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              onClick={onMovieClick}
              variant={variant}
            />
          ))}
        </div>

        <button 
          onClick={() => scroll('right')}
          className={`absolute top-0 bottom-0 right-0 z-20 bg-gradient-to-l from-black via-black/60 to-transparent w-16 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity duration-300 ${isHovered ? 'md:opacity-100' : ''}`}
        >
          <ChevronRight className="w-10 h-10 text-white drop-shadow-lg" />
        </button>
      </div>
    </div>
  );
};