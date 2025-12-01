export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  backdropUrl: string; // Wide image for hero
  genre: string[];
  rating: number;
  year: number;
  duration: string;
}

export interface Category {
  id: string;
  title: string;
  movies: Movie[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  recommendations?: Movie[];
}
