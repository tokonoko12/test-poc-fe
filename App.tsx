import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ContentRow } from './components/ContentRow';
import { MovieDetail } from './components/MovieDetail';
import { Movie } from './types';
import { tmdb } from './services/tmdbService';
import { Flame, Heart, Sparkles, Film } from 'lucide-react';

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  // Data States
  const [heroMovie, setHeroMovie] = useState<Movie | null>(null);
  const [trending, setTrending] = useState<Movie[]>([]);
  const [topRated, setTopRated] = useState<Movie[]>([]);
  const [upcoming, setUpcoming] = useState<Movie[]>([]);
  const [action, setAction] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch TMDB Data
  useEffect(() => {
    const loadData = async () => {
      try {
        const [trendingData, topRatedData, upcomingData, actionData] = await Promise.all([
          tmdb.getTrending(),
          tmdb.getTopRated(),
          tmdb.getUpcoming(),
          tmdb.getActionMovies()
        ]);

        setTrending(trendingData);
        setTopRated(topRatedData);
        setUpcoming(upcomingData);
        setAction(actionData);

        // Set a random trending movie as Hero
        if (trendingData.length > 0) {
          const randomHero = trendingData[Math.floor(Math.random() * Math.min(5, trendingData.length))];
          setHeroMovie(randomHero);
        }
      } catch (error) {
        console.error("Failed to load TMDB data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  const handleMovieSelect = (movie: Movie) => {
    setSelectedMovie(movie);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen font-sans text-white overflow-x-hidden selection:bg-red-500 selection:text-white">
      <Navbar onSearchClick={() => console.log("Search clicked")} scrolled={scrolled} />

      <main className="pb-20">
        {heroMovie && (
          <Hero 
            movie={heroMovie} 
            onPlay={() => setSelectedMovie(heroMovie)} 
            onInfo={handleMovieSelect} 
          />
        )}

        <div className="relative z-10 -mt-32 bg-gradient-to-t from-background via-background to-transparent pt-32 space-y-2">
            
            {/* Talk Of The Town Section */}
            <ContentRow 
               title="Talk Of The Town" 
               icon={<Flame className="w-5 h-5 text-orange-500 fill-current" />}
               movies={trending} 
               onMovieClick={handleMovieSelect} 
            />

            <ContentRow 
               title="Editor's Pick Of The Week" 
               icon={<Heart className="w-5 h-5 text-red-500 fill-current" />}
               movies={topRated} 
               onMovieClick={handleMovieSelect} 
            />

            <ContentRow 
               title="Don't Miss These on Mux" 
               icon={<Sparkles className="w-5 h-5 text-blue-500 fill-current" />}
               movies={upcoming} 
               onMovieClick={handleMovieSelect} 
               variant="landscape" 
            />

            <ContentRow 
               title="Action Thrillers" 
               icon={<Film className="w-5 h-5 text-purple-500" />}
               movies={action} 
               onMovieClick={handleMovieSelect} 
            />
        </div>
      </main>

      {/* Video Player / Detail View */}
      {selectedMovie && (
        <MovieDetail 
          movie={selectedMovie} 
          onClose={() => setSelectedMovie(null)} 
          relatedMovies={trending} // Pass trending as default related for now
          onMovieSelect={handleMovieSelect}
        />
      )}
    </div>
  );
}