// OpenAI Service for book recommendations
export class OpenAIService {
  private apiKey: string;
  private baseUrl: string = 'https://api.openai.com/v1';

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async generateRecommendations(userPreferences: string, books: any[]): Promise<any[]> {
    try {
      // Clean the API key to ensure it only contains valid characters
      const cleanApiKey = this.apiKey.replace(/[^\x00-\x7F]/g, "").trim();
      
      const bookCatalog = books.map(book => ({
        id: book.id,
        title: book.title,
        author: book.author,
        genre: book.genre,
        description: book.description,
        themes: book.themes,
        mood: book.mood,
        difficulty: book.difficulty,
        rating: book.rating
      }));

      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cleanApiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: `You are an expert librarian and book recommendation specialist. You have access to a catalog of books and must recommend the most suitable ones based on user preferences.

Your task is to:
1. Analyze the user's preferences for themes, genres, mood, and reading style
2. Match books from the catalog based on semantic similarity
3. Provide detailed reasoning for each recommendation
4. Return ONLY a valid JSON array with no additional text

Available books catalog:
${JSON.stringify(bookCatalog, null, 2)}

Return format (JSON array only):
[
  {
    "bookId": "string",
    "reasoning": "detailed explanation of why this book matches the user's preferences",
    "matchScore": number (0-100),
    "specificMatches": ["theme1", "mood1", "genre1"]
  }
]

Return 3-5 recommendations maximum.`
            },
            {
              role: 'user',
              content: `Based on my reading preferences: "${userPreferences}", please recommend books from the catalog. Focus on semantic matching of themes, mood, and content relevance.`
            }
          ],
          max_tokens: 1500,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(`OpenAI API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`);
      }

      const data = await response.json();
      const content = data.choices[0].message.content.trim();
      
      // Clean up the response to ensure it's valid JSON
      let cleanContent = content;
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.replace(/```json\n?/, '').replace(/\n?```$/, '');
      }
      if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.replace(/```\n?/, '').replace(/\n?```$/, '');
      }

      const recommendations = JSON.parse(cleanContent);
      
      if (!Array.isArray(recommendations)) {
        throw new Error('Invalid response format from OpenAI');
      }

      return recommendations;
    } catch (error) {
      console.error('OpenAI API Error:', error);
      throw error;
    }
  }

  async analyzePreferences(userInput: string): Promise<string> {
    try {
      // Clean the API key to ensure it only contains valid characters
      const cleanApiKey = this.apiKey.replace(/[^\x00-\x7F]/g, "").trim();
      
      const response = await fetch(`${this.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${cleanApiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are a literary preference analyzer. Extract key themes, genres, moods, and reading preferences from user input. Be specific and insightful.'
            },
            {
              role: 'user',
              content: `Analyze these reading preferences and extract key themes, preferred genres, mood preferences, and reading style: "${userInput}"`
            }
          ],
          max_tokens: 300,
          temperature: 0.5
        })
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI Analysis Error:', error);
      throw error;
    }
  }
}

// Enhanced fallback recommendation engine
export class FallbackRecommendationEngine {
  generateRecommendations(userPreferences: string, books: any[]) {
    const keywords = userPreferences.toLowerCase().split(/[\s,]+/).filter(word => word.length > 2);
    
    const scoredBooks = books.map(book => {
      let score = 0;
      const searchText = `${book.title} ${book.author} ${book.description} ${book.themes.join(' ')} ${book.mood.join(' ')} ${book.genre.join(' ')}`.toLowerCase();
      
      // Keyword matching
      keywords.forEach(keyword => {
        const keywordRegex = new RegExp(`\\b${keyword}\\b`, 'i');
        if (keywordRegex.test(searchText)) {
          score += 10;
        }
        // Partial matches
        if (searchText.includes(keyword)) {
          score += 5;
        }
      });
      
      // Enhanced theme matching
      book.themes.forEach((theme: string) => {
        keywords.forEach(keyword => {
          if (theme.toLowerCase().includes(keyword) || keyword.includes(theme.toLowerCase())) {
            score += 25;
          }
        });
      });
      
      // Enhanced mood matching
      book.mood.forEach((mood: string) => {
        keywords.forEach(keyword => {
          if (mood.toLowerCase().includes(keyword) || keyword.includes(mood.toLowerCase())) {
            score += 20;
          }
        });
      });

      // Genre matching
      book.genre.forEach((genre: string) => {
        keywords.forEach(keyword => {
          if (genre.toLowerCase().includes(keyword) || keyword.includes(genre.toLowerCase())) {
            score += 15;
          }
        });
      });

      // Generate reasoning based on matches
      const matchedElements = [];
      if (book.themes.some((theme: string) => keywords.some(k => theme.toLowerCase().includes(k)))) {
        matchedElements.push('themes');
      }
      if (book.mood.some((mood: string) => keywords.some(k => mood.toLowerCase().includes(k)))) {
        matchedElements.push('mood');
      }
      if (book.genre.some((genre: string) => keywords.some(k => genre.toLowerCase().includes(k)))) {
        matchedElements.push('genre');
      }

      const reasoning = matchedElements.length > 0 
        ? `This book matches your preferences in ${matchedElements.join(', ')}. ${book.description.slice(0, 100)}...`
        : `This book has similar themes and style to what you're looking for. ${book.description.slice(0, 100)}...`;

      return { ...book, score, reasoning };
    });

    return scoredBooks
      .filter(book => book.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);
  }
}