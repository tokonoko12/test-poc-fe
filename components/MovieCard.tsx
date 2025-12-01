import React from 'react';
import { Play } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  onClick: (movie: Movie) => void;
  variant?: 'portrait' | 'landscape';
}

export const MovieCard: React.FC<MovieCardProps> = ({ movie, onClick, variant = 'portrait' }) => {
  return (
    <div 
      className={`relative group cursor-pointer flex-shrink-0 transition-all duration-300 hover:z-10 ${
        variant === 'portrait' ? 'w-[160px] md:w-[200px]' : 'w-[280px] md:w-[350px]'
      }`}
      onClick={() => onClick(movie)}
    >
      <div className={`relative overflow-hidden rounded-xl bg-gray-900 transition-transform duration-300 group-hover:scale-105 shadow-2xl ${
        variant === 'portrait' ? 'aspect-[2/3]' : 'aspect-video'
      }`}>
        <img
          src={variant === 'portrait' ? movie.thumbnailUrl : movie.backdropUrl}
          alt={movie.title}
          loading="lazy"
          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
        />
        
        {/* Minimal Hover Overlay */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
             <div className="w-12 h-12 rounded-full border border-white/50 flex items-center justify-center bg-black/30 backdrop-blur-sm">
                <Play className="w-5 h-5 text-white fill-white" />
             </div>
        </div>
      </div>

      <div className="mt-3 px-1">
        <h3 className="text-gray-100 font-semibold text-base leading-tight truncate tracking-tight group-hover:text-white transition-colors">{movie.title}</h3>
        <p className="text-xs text-gray-500 mt-1 font-medium tracking-wide">
          {movie.duration.includes('m') || movie.duration.includes('Season') ? movie.duration : `${movie.year} • Movie`}
        </p>
      </div>
    </div>
  );
};