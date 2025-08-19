import React from 'react';
import { Book } from '../types/Book';
import { Star, Calendar, BookOpen, Tag } from 'lucide-react';

interface BookCardProps {
  book: Book & { reasoning?: string; score?: number };
  onClick: (book: Book) => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onClick }) => {
  return (
    <div 
      className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1 border border-gray-100"
      onClick={() => onClick(book)}
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={book.cover} 
          alt={book.title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
        />
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full px-2 py-1 flex items-center space-x-1">
          <Star className="w-4 h-4 text-yellow-500 fill-current" />
          <span className="text-sm font-semibold text-gray-800">{book.rating}</span>
        </div>
        <div className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-xs font-medium">
          {book.difficulty}
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2 leading-tight">
          {book.title}
        </h3>
        <p className="text-gray-600 font-medium mb-3">{book.author}</p>
        
        <p className="text-gray-700 text-sm mb-4 line-clamp-3 leading-relaxed">
          {book.description}
        </p>

        {book.reasoning && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg p-3 mb-4 border-l-4 border-purple-500">
            <p className="text-sm text-gray-700 font-medium">Why this matches:</p>
            <p className="text-sm text-gray-600 mt-1">{book.reasoning}</p>
          </div>
        )}

        <div className="flex flex-wrap gap-2 mb-4">
          {book.genre.slice(0, 2).map((g, index) => (
            <span 
              key={index}
              className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-2 py-1 rounded-lg text-xs font-medium"
            >
              {g}
            </span>
          ))}
          {book.genre.length > 2 && (
            <span className="text-gray-500 text-xs">+{book.genre.length - 2} more</span>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <BookOpen className="w-4 h-4" />
            <span>{book.pages} pages</span>
          </div>
          <div className="flex items-center space-x-1">
            <Calendar className="w-4 h-4" />
            <span>{book.publishYear}</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-1 mt-3">
          {book.themes.slice(0, 3).map((theme, index) => (
            <span 
              key={index}
              className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs"
            >
              {theme}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};