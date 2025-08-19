import React from 'react';
import { Book } from '../types/Book';
import { X, Star, Calendar, BookOpen, Tag, Globe, Hash } from 'lucide-react';

interface BookModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

export const BookModal: React.FC<BookModalProps> = ({ book, isOpen, onClose }) => {
  if (!isOpen || !book) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-auto shadow-2xl">
        <div className="relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm rounded-full p-2 hover:bg-gray-100 transition-colors z-10"
          >
            <X className="w-5 h-5 text-gray-600" />
          </button>
          
          <div className="grid md:grid-cols-5 gap-6 p-6">
            <div className="md:col-span-2">
              <img 
                src={book.cover} 
                alt={book.title}
                className="w-full rounded-xl shadow-lg"
              />
              
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-current" />
                    <span className="font-semibold text-lg">{book.rating}</span>
                    <span className="text-gray-500">rating</span>
                  </div>
                  <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {book.difficulty}
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2">
                    <BookOpen className="w-4 h-4 text-gray-500" />
                    <span>{book.pages} pages</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <span>{book.publishYear}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2 text-sm">
                  <Hash className="w-4 h-4 text-gray-500" />
                  <span className="font-mono text-gray-600">{book.isbn}</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-3 space-y-6">
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-2">{book.title}</h2>
                <p className="text-xl text-gray-600 font-medium">{book.author}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Description</h3>
                <p className="text-gray-700 leading-relaxed">{book.description}</p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Genres</h3>
                <div className="flex flex-wrap gap-2">
                  {book.genre.map((g, index) => (
                    <span 
                      key={index}
                      className="bg-gradient-to-r from-purple-100 to-blue-100 text-purple-700 px-3 py-1 rounded-lg font-medium"
                    >
                      {g}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Themes</h3>
                <div className="flex flex-wrap gap-2">
                  {book.themes.map((theme, index) => (
                    <span 
                      key={index}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg font-medium transition-colors"
                    >
                      {theme}
                    </span>
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">Mood</h3>
                <div className="flex flex-wrap gap-2">
                  {book.mood.map((m, index) => (
                    <span 
                      key={index}
                      className="bg-gradient-to-r from-green-100 to-teal-100 text-green-700 px-3 py-1 rounded-lg font-medium"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};