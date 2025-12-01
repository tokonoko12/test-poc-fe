import React from 'react';
import { Play, Info, Star } from 'lucide-react';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
  onPlay: (movie: Movie) => void;
  onInfo: (movie: Movie) => void;
}

export const Hero: React.FC<HeroProps> = ({ movie, onPlay, onInfo }) => {
  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={movie.backdropUrl} 
          alt={movie.title} 
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6 animate-fade-in-up">
          {/* Metadata */}
          <div className="flex items-center space-x-4 text-sm font-medium text-gray-300">
            <div className="flex items-center text-yellow-400">
              <Star className="w-4 h-4 fill-current mr-1" />
              {movie.rating}
            </div>
            <span>|</span>
            <span>{movie.year}</span>
            <span>|</span>
            <span className="border border-gray-600 px-2 py-0.5 rounded text-xs">4K Ultra HD</span>
            <span>|</span>
            <span className="text-gray-400">{movie.duration}</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-none drop-shadow-2xl">
            {movie.title}
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-gray-200 line-clamp-3 drop-shadow-md">
            {movie.description}
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <button 
              onClick={() => onPlay(movie)}
              className="flex items-center px-8 py-3 bg-white text-black rounded-lg font-bold hover:bg-gray-200 transition-colors duration-200"
            >
              <Play className="w-5 h-5 mr-2 fill-current" />
              Watch Now
            </button>
            <button 
              onClick={() => onInfo(movie)}
              className="flex items-center px-8 py-3 bg-white/20 backdrop-blur-md text-white border border-white/30 rounded-lg font-bold hover:bg-white/30 transition-colors duration-200"
            >
              <Info className="w-5 h-5 mr-2" />
              More Info
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
