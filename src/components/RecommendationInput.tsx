import React, { useState } from 'react';
import { Search, Sparkles, BookOpen, Loader2 } from 'lucide-react';

interface RecommendationInputProps {
  onSubmit: (preferences: string, useAI: boolean) => void;
  isLoading: boolean;
}

export const RecommendationInput: React.FC<RecommendationInputProps> = ({ onSubmit, isLoading }) => {
  const [preferences, setPreferences] = useState('');
  const [useAI, setUseAI] = useState(true);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (preferences.trim()) {
      onSubmit(preferences.trim(), useAI);
    }
  };

  const examplePreferences = [
    "I love psychological thrillers with complex characters",
    "Looking for uplifting books about personal growth",
    "Science fiction with themes of friendship and discovery",
    "Historical fiction with strong female characters"
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-4">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">Find Your Next Great Read</h2>
        <p className="text-white/80 text-lg">Describe what you're looking for in natural language</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <textarea
            value={preferences}
            onChange={(e) => setPreferences(e.target.value)}
            placeholder="Tell me about your reading preferences... (e.g., 'I enjoy thought-provoking books about human psychology and complex relationships')"
            className="w-full h-32 px-4 py-3 rounded-xl border border-white/30 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent resize-none"
          />
          <div className="absolute bottom-3 right-3">
            <Search className="w-5 h-5 text-white/60" />
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={useAI}
              onChange={(e) => setUseAI(e.target.checked)}
              className="rounded border-white/30 bg-white/20 text-purple-600 focus:ring-2 focus:ring-white/50"
            />
            <span className="text-white flex items-center space-x-1">
              <Sparkles className="w-4 h-4" />
              <span>Use AI-powered recommendations</span>
            </span>
          </label>
        </div>

        <button
          type="submit"
          disabled={!preferences.trim() || isLoading}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Finding Perfect Matches...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Get Recommendations</span>
            </>
          )}
        </button>
      </form>

      <div className="mt-8">
        <p className="text-white/80 text-sm mb-4">Try these examples:</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {examplePreferences.map((example, index) => (
            <button
              key={index}
              onClick={() => setPreferences(example)}
              className="text-left p-3 bg-white/10 hover:bg-white/20 rounded-lg text-white/90 text-sm transition-all duration-200 border border-white/20 hover:border-white/40"
            >
              "{example}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};