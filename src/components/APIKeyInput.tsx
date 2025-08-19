import React, { useState } from 'react';
import { Key, Eye, EyeOff, ExternalLink } from 'lucide-react';

interface APIKeyInputProps {
  onSubmit: (apiKey: string) => void;
}

export const APIKeyInput: React.FC<APIKeyInputProps> = ({ onSubmit }) => {
  const [apiKey, setApiKey] = useState('');
  const [showKey, setShowKey] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim()) {
      // Clean the API key to remove any non-ASCII characters
      const cleanedKey = apiKey.trim().replace(/[^\x00-\x7F]/g, "");
      onSubmit(cleanedKey);
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 shadow-2xl border border-white/20 max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex justify-center mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-4">
            <Key className="w-8 h-8 text-white" />
          </div>
        </div>
        <h2 className="text-3xl font-bold text-white mb-3">Enable AI Recommendations</h2>
        <p className="text-white/80 text-lg">Enter your OpenAI API key for intelligent book matching</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="relative">
          <input
            type={showKey ? 'text' : 'password'}
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="sk-..."
            className="w-full px-4 py-4 pr-12 rounded-xl border border-white/30 bg-white/20 backdrop-blur-sm text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
          />
          <button
            type="button"
            onClick={() => setShowKey(!showKey)}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white"
          >
            {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>

        <button
          type="submit"
          disabled={!apiKey.trim()}
          className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Enable AI Recommendations
        </button>
      </form>

      <div className="mt-8 p-6 bg-blue-500/20 rounded-xl border border-blue-400/30">
        <h3 className="text-white font-semibold mb-3 flex items-center">
          <Key className="w-5 h-5 mr-2" />
          How to get your OpenAI API Key:
        </h3>
        <ol className="text-white/90 text-sm space-y-2 list-decimal list-inside">
          <li>Visit <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-blue-300 hover:text-blue-200 underline inline-flex items-center">platform.openai.com <ExternalLink className="w-3 h-3 ml-1" /></a></li>
          <li>Sign in or create an account</li>
          <li>Navigate to "API Keys" section</li>
          <li>Click "Create new secret key"</li>
          <li>Copy and paste the key here</li>
        </ol>
        <div className="mt-4 p-3 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
          <p className="text-yellow-200 text-xs">
            <strong>Note:</strong> Make sure you have credits in your OpenAI account. New accounts get $5 free credit, but you may need to add a payment method for continued use.
          </p>
        </div>
        <p className="text-white/70 text-xs mt-4">
          Your API key is stored locally and never sent to our servers. Without an API key, the system will use a basic recommendation algorithm.
        </p>
      </div>
    </div>
  );
};