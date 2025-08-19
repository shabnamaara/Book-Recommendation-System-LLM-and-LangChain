import React, { useState, useCallback } from 'react';
import { BookCard } from './components/BookCard';
import { BookModal } from './components/BookModal';
import { RecommendationInput } from './components/RecommendationInput';
import { APIKeyInput } from './components/APIKeyInput';
import { Book } from './types/Book';
import { books } from './data/books';
import { OpenAIService, FallbackRecommendationEngine } from './services/openai';
import { BookOpen, Sparkles, Settings, Brain, Zap } from 'lucide-react';

function App() {
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [recommendations, setRecommendations] = useState<(Book & { reasoning?: string; score?: number })[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [openaiService, setOpenaiService] = useState<OpenAIService | null>(null);
  const [showAPIKeyInput, setShowAPIKeyInput] = useState(false);
  const [lastQuery, setLastQuery] = useState<string>('');
  
  const fallbackEngine = new FallbackRecommendationEngine();

  const handleAPIKeySubmit = (apiKey: string) => {
    // Validate API key format
    if (!apiKey.startsWith('sk-')) {
      setError('Invalid API key format. OpenAI API keys should start with "sk-"');
      return;
    }
    
    // Clean and validate the API key
    const cleanedKey = apiKey.replace(/[^\x00-\x7F]/g, "").trim();
    if (cleanedKey !== apiKey.trim()) {
      setError('API key contains invalid characters. Please copy the key again from OpenAI.');
      return;
    }
    
    setOpenaiService(new OpenAIService(cleanedKey));
    setShowAPIKeyInput(false);
    setError(null);
  };

  const handleRecommendationRequest = async (preferences: string, useAI: boolean) => {
    if (useAI && !openaiService) {
      setShowAPIKeyInput(true);
      return;
    }

    setIsLoading(true);
    setError(null);
    setLastQuery(preferences);

    try {
      if (useAI && openaiService) {
        // Use OpenAI for intelligent recommendations
        const aiRecommendations = await openaiService.generateRecommendations(preferences, books);
        
        const formattedRecommendations = aiRecommendations.map((rec: any) => {
          const book = books.find(b => b.id === rec.bookId);
          return book ? { 
            ...book, 
            reasoning: rec.reasoning, 
            score: rec.matchScore 
          } : null;
        }).filter(Boolean);
        
        if (formattedRecommendations.length > 0) {
          setRecommendations(formattedRecommendations);
        } else {
          throw new Error('No valid recommendations returned from AI');
        }
      } else {
        // Use fallback recommendation engine
        const fallbackRecs = fallbackEngine.generateRecommendations(preferences, books);
        setRecommendations(fallbackRecs);
      }
    } catch (error) {
      console.error('Recommendation error:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      if (errorMessage.includes('401') || errorMessage.includes('authentication')) {
        setError('Invalid API key. Please check your OpenAI API key and try again.');
        setShowAPIKeyInput(true);
      } else if (errorMessage.includes('429')) {
        setError('API rate limit exceeded. Using fallback algorithm.');
      } else if (errorMessage.includes('quota')) {
        setError('API quota exceeded. Using fallback algorithm.');
      } else {
        setError(`AI recommendations failed: ${errorMessage}. Using fallback algorithm.`);
      }
      
      // Use fallback recommendations on error
      const fallbackRecs = fallbackEngine.generateRecommendations(preferences, books);
      setRecommendations(fallbackRecs);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBookClick = useCallback((book: Book) => {
    setSelectedBook(book);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedBook(null);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-purple-500/10 to-transparent rounded-full animate-pulse"></div>
        <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-gradient-to-tl from-blue-500/10 to-transparent rounded-full animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="text-center py-12 px-4">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-6 shadow-2xl">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            AI Book Recommender
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            Discover your next favorite book through intelligent semantic matching and natural language understanding
          </p>
          
          <div className="flex flex-wrap justify-center gap-8 text-white/80">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span>AI-Powered</span>
            </div>
            <div className="flex items-center space-x-2">
              <Brain className="w-5 h-5 text-blue-400" />
              <span>Semantic Analysis</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5 text-green-400" />
              <span>Instant Results</span>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4">
          {/* API Key Input or Recommendation Input */}
          {showAPIKeyInput ? (
            <APIKeyInput onSubmit={handleAPIKeySubmit} />
          ) : (
            <RecommendationInput 
              onSubmit={handleRecommendationRequest}
              isLoading={isLoading}
            />
          )}

          {/* Settings Button */}
          <div className="text-center mt-6">
            <button
              onClick={() => setShowAPIKeyInput(!showAPIKeyInput)}
              className="text-white/70 hover:text-white transition-colors inline-flex items-center space-x-2"
            >
              <Settings className="w-4 h-4" />
              <span>{openaiService ? 'AI Enabled' : 'Enable AI Recommendations'}</span>
            </button>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mt-8 max-w-4xl mx-auto">
              <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4 text-yellow-200">
                <p className="font-medium">⚠️ {error}</p>
              </div>
            </div>
          )}

          {/* Results Section */}
          {recommendations.length > 0 && (
            <div className="mt-12">
              <div className="text-center mb-8">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Recommended for You
                </h2>
                <p className="text-white/80">
                  Based on: <span className="italic">"{lastQuery}"</span>
                </p>
                {!openaiService && (
                  <p className="text-yellow-300/80 text-sm mt-2">
                    Using basic algorithm - add OpenAI API key for advanced AI recommendations
                  </p>
                )}
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {recommendations.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onClick={handleBookClick}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Featured Books Section */}
          {recommendations.length === 0 && !isLoading && (
            <div className="mt-16">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold text-white mb-4">
                  Featured Books
                </h2>
                <p className="text-white/80">
                  Explore our curated collection while you think about your preferences
                </p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {books.slice(0, 6).map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onClick={handleBookClick}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center py-12 px-4 mt-16">
          <div className="text-white/60">
            <p className="mb-2">Powered by OpenAI GPT & React</p>
            <p className="text-sm">Semantic book recommendations with natural language understanding</p>
          </div>
        </footer>
      </div>

      {/* Book Modal */}
      <BookModal
        book={selectedBook}
        isOpen={!!selectedBook}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;