export interface Book {
  id: string;
  title: string;
  author: string;
  genre: string[];
  description: string;
  themes: string[];
  mood: string[];
  difficulty: 'easy' | 'medium' | 'hard';
  pages: number;
  rating: number;
  publishYear: number;
  cover: string;
  isbn: string;
}