import { Movie } from '../types';

const API_KEY = '15d2ea6d0dc1d476efbca3eba2b9bbfb';
const BASE_URL = 'https://api.themoviedb.org/3';
const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

// Genre mapping for TMDB IDs
const GENRES: { [key: number]: string } = {
  28: 'Action', 12: 'Adventure', 16: 'Animation', 35: 'Comedy', 80: 'Crime',
  99: 'Documentary', 18: 'Drama', 10751: 'Family', 14: 'Fantasy', 36: 'History',
  27: 'Horror', 10402: 'Music', 9648: 'Mystery', 10749: 'Romance', 878: 'Sci-Fi',
  10770: 'TV Movie', 53: 'Thriller', 10752: 'War', 37: 'Western', 10759: 'Action & Adventure',
  10765: 'Sci-Fi & Fantasy'
};

const fetchFromTMDB = async (endpoint: string, params: string = '') => {
  const url = `${BASE_URL}${endpoint}?api_key=${API_KEY}&language=en-US${params}`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to fetch from TMDB: ${response.statusText}`);
  }
  return response.json();
};

const mapResultToMovie = (result: any): Movie => {
  const isTv = result.media_type === 'tv' || result.first_air_date;
  const title = result.title || result.name;
  const year = new Date(result.release_date || result.first_air_date || Date.now()).getFullYear();
  
  return {
    id: result.id.toString(),
    title: title,
    description: result.overview || 'No description available.',
    thumbnailUrl: result.poster_path 
      ? `${IMAGE_BASE_URL}/w500${result.poster_path}` 
      : 'https://via.placeholder.com/500x750?text=No+Poster',
    backdropUrl: result.backdrop_path 
      ? `${IMAGE_BASE_URL}/original${result.backdrop_path}` 
      : 'https://via.placeholder.com/1920x1080?text=No+Backdrop',
    genre: result.genre_ids 
      ? result.genre_ids.map((id: number) => GENRES[id]).filter(Boolean).slice(0, 3) 
      : [],
    rating: result.vote_average ? Number(result.vote_average.toFixed(1)) : 0,
    year: year || 0,
    duration: isTv ? 'TV Series' : 'Movie'
  };
};

export const tmdb = {
  getTrending: async (): Promise<Movie[]> => {
    const data = await fetchFromTMDB('/trending/all/week');
    return data.results.map(mapResultToMovie);
  },
  getTopRated: async (): Promise<Movie[]> => {
    const data = await fetchFromTMDB('/movie/top_rated');
    return data.results.map(mapResultToMovie);
  },
  getUpcoming: async (): Promise<Movie[]> => {
    const data = await fetchFromTMDB('/movie/upcoming');
    return data.results.map(mapResultToMovie);
  },
  getActionMovies: async (): Promise<Movie[]> => {
    const data = await fetchFromTMDB('/discover/movie', '&with_genres=28&sort_by=popularity.desc');
    return data.results.map(mapResultToMovie);
  },
  searchMulti: async (query: string): Promise<Movie[]> => {
    if (!query) return [];
    const data = await fetchFromTMDB('/search/multi', `&query=${encodeURIComponent(query)}&page=1&include_adult=false`);
    return data.results.filter((item: any) => item.media_type !== 'person').map(mapResultToMovie);
  },
  getRecommendations: async (movieId: string): Promise<Movie[]> => {
    // Note: This endpoint works for movies. For TV it's /tv/{id}/recommendations
    // We'll try movie first.
    try {
        const data = await fetchFromTMDB(`/movie/${movieId}/recommendations`);
        return data.results.map(mapResultToMovie);
    } catch {
        return [];
    }
  },
  getDetails: async (movieId: string, isTv: boolean = false): Promise<any> => {
     const endpoint = isTv ? `/tv/${movieId}` : `/movie/${movieId}`;
     return fetchFromTMDB(endpoint);
  }
};