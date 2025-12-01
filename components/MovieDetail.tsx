import React, { useEffect, useState } from 'react';
import { X, Play, Info, Star, Search } from 'lucide-react';
import { Movie } from '../types';
import { ContentRow } from './ContentRow';
import { tmdb } from '../services/tmdbService';

interface MovieDetailProps {
  movie: Movie;
  onClose: () => void;
  relatedMovies: Movie[];
  onMovieSelect: (movie: Movie) => void;
}

export const MovieDetail: React.FC<MovieDetailProps> = ({ movie, onClose, relatedMovies: initialRelated, onMovieSelect }) => {
  const [detailedMovie, setDetailedMovie] = useState<Movie>(movie);
  const [recommendations, setRecommendations] = useState<Movie[]>(initialRelated);

  useEffect(() => {
    // Lock body scroll
    document.body.style.overflow = 'hidden';
    
    // Fetch recommendations for this specific movie
    const fetchExtraData = async () => {
        const recs = await tmdb.getRecommendations(movie.id);
        if (recs.length > 0) {
            setRecommendations(recs);
        }

        // Try to fetch detailed info for runtime if it's generic
        if (movie.duration === 'Movie' || movie.duration === 'TV Series') {
             try {
                 const isTv = movie.duration === 'TV Series'; // Heuristic
                 const details = await tmdb.getDetails(movie.id, isTv);
                 
                 let runtime = '';
                 if (isTv && details.number_of_seasons) {
                    runtime = `${details.number_of_seasons} Season${details.number_of_seasons > 1 ? 's' : ''}`;
                 } else if (details.runtime) {
                    const h = Math.floor(details.runtime / 60);
                    const m = details.runtime % 60;
                    runtime = `${h}h ${m}m`;
                 }

                 if (runtime) {
                     setDetailedMovie(prev => ({ ...prev, duration: runtime }));
                 }
             } catch (e) {
                 // Ignore error, stick to basic info
             }
        }
    };

    fetchExtraData();

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [movie.id]);

  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-y-auto animate-fade-in custom-scrollbar">
       {/* Top Navigation */}
       <div className="sticky top-0 left-0 right-0 p-6 flex justify-between items-center z-50 bg-gradient-to-b from-black/90 to-transparent pointer-events-none">
          <button 
            onClick={onClose} 
            className="pointer-events-auto p-2 rounded-full border border-white/20 bg-black/20 backdrop-blur-md hover:bg-white hover:border-white transition-all group"
          >
             <X className="w-6 h-6 text-white group-hover:rotate-90 transition-transform" />
          </button>
          
          <div className="hidden md:flex items-center space-x-8 text-[10px] font-bold tracking-[0.2em] text-gray-400 pointer-events-auto bg-black/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/5">
             <button className="hover:text-white transition-colors flex items-center gap-2"><Search className="w-3 h-3" /> SEARCH</button>
             <div className="w-px h-3 bg-gray-700"></div>
             <button className="hover:text-white transition-colors">MOVIES</button>
             <div className="w-px h-3 bg-gray-700"></div>
             <button className="hover:text-white transition-colors">SERIES</button>
             <div className="w-px h-3 bg-gray-700"></div>
             <button className="hover:text-white transition-colors">CALENDAR</button>
          </div>
       </div>

       {/* Hero Section */}
       <div className="relative w-full h-[85vh] -mt-[88px]">
          <div className="absolute inset-0">
             <img src={detailedMovie.backdropUrl} className="w-full h-full object-cover" alt={detailedMovie.title} />
             <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent"></div>
             <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
          </div>

          <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 pb-24 flex flex-col justify-end h-full max-w-5xl">
             <div className="animate-fade-in-up">
                <h1 className="text-5xl md:text-8xl font-bold text-white mb-6 tracking-tighter leading-none">
                  {detailedMovie.title}
                </h1>
                
                <div className="flex items-center gap-6 text-sm font-semibold text-gray-300 mb-8 tracking-wide">
                    {detailedMovie.rating > 0 && (
                        <div className="flex items-center text-white gap-1.5 bg-yellow-500/10 px-2 py-1 rounded border border-yellow-500/20">
                            <Star className="w-3.5 h-3.5 fill-yellow-500 text-yellow-500" />
                            <span>{detailedMovie.rating}</span>
                        </div>
                    )}
                    <span>{detailedMovie.year}</span>
                    <span>|</span>
                    <span>{detailedMovie.duration}</span>
                    <span>|</span>
                    <span className="uppercase border border-gray-500 px-2 py-0.5 text-[10px] rounded tracking-wider text-gray-400">4K Ultra HD</span>
                    {detailedMovie.genre && detailedMovie.genre.length > 0 && (
                         <>
                            <span>|</span>
                            <span className="text-gray-400">{detailedMovie.genre.join(', ')}</span>
                         </>
                    )}
                </div>

                <p className="text-lg md:text-xl text-gray-300 leading-relaxed max-w-2xl mb-12 line-clamp-4 font-light">
                    {detailedMovie.description}
                </p>

                <div className="flex flex-wrap gap-5">
                    <button className="px-10 py-4 bg-white text-black text-xs font-bold tracking-[0.2em] hover:bg-gray-200 transition-all duration-300 uppercase flex items-center gap-3 rounded-sm">
                      <Play className="w-4 h-4 fill-black" />
                      WATCH NOW
                    </button>
                    <button className="px-10 py-4 border border-gray-600 text-gray-300 text-xs font-bold tracking-[0.2em] hover:border-white hover:text-white transition-all duration-300 uppercase rounded-sm flex items-center gap-3">
                      <Info className="w-4 h-4" />
                      TRAILER
                    </button>
                </div>
             </div>
          </div>
       </div>

       {/* Rows Section */}
       <div className="relative z-10 bg-black pb-24 space-y-12">
          <div className="h-20 bg-gradient-to-b from-transparent to-black -mt-20 relative z-20 pointer-events-none"></div>
          
          <ContentRow 
             title="More Like This" 
             movies={recommendations} 
             onMovieClick={onMovieSelect} 
             variant="portrait"
          />
       </div>
    </div>
  );
};