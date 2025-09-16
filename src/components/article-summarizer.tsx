import { useState } from 'react';
import { FileText, Zap, Twitter, List, Copy, Check } from 'lucide-react';

const ArticleSummarizer = () => {
  const [article, setArticle] = useState('');
  const [summary, setSummary] = useState('');
  const [summaryType, setSummaryType] = useState<'bullets' | 'tweet'>('bullets');
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  // Mock AI summarization function
  interface SummarizeArticleOptions {
    text: string;
    type: 'bullets' | 'tweet';
  }

  const summarizeArticle = async (
    text: string,
    type: SummarizeArticleOptions['type']
  ): Promise<string> => {
    // Simulate API delay
    await new Promise<void>(resolve => setTimeout(resolve, 2000));
    
    const sentences: string[] = text.split(/[.!?]+/).filter(s => s.trim().length > 10);
    
    if (type === 'tweet') {
      // Create tweet-sized summary (under 280 characters)
      const keyPoints: string[] = sentences.slice(0, 3).map(s => s.trim());
      let tweetSummary: string = keyPoints.join('. ');
      if (tweetSummary.length > 250) {
        tweetSummary = tweetSummary.substring(0, 247) + '...';
      }
      return tweetSummary;
    } else {
      // Create bullet point summary
      const keyPoints: string[] = sentences
        .filter((_, index) => index % Math.ceil(sentences.length / 5) === 0)
        .slice(0, 5)
        .map(s => s.trim().substring(0, 100) + (s.length > 100 ? '...' : ''));
      
      return keyPoints.map(point => `• ${point}`).join('\n');
    }
  };

  const handleSummarize = async () => {
    if (!article.trim()) {
      alert('Please paste an article to summarize');
      return;
    }

    setIsLoading(true);
    try {
      const result = await summarizeArticle(article, summaryType);
      setSummary(result);
    } catch (error) {
      console.error('Summarization failed:', error);
      alert('Failed to summarize the article. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (summary) {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const wordCount = article.trim() ? article.trim().split(/\s+/).length : 0;
  const charCount = summary.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex justify-center items-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl text-white">
              <FileText size={32} />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Article Summarizer
            </h1>
          </div>
          <p className="text-gray-600 text-lg">
            Transform long articles into concise summaries with AI
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Input Section */}
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <FileText className="text-blue-500" size={20} />
              <h2 className="text-xl font-semibold text-gray-800">Article Input</h2>
              {wordCount > 0 && (
                <span className="ml-auto text-sm text-gray-500">
                  {wordCount} words
                </span>
              )}
            </div>
            
            <textarea
              value={article}
              onChange={(e) => setArticle(e.target.value)}
              placeholder="Paste your long article here... The more text you provide, the better the summary will be!"
              className="w-full h-80 p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:outline-none resize-none text-gray-700 leading-relaxed"
            />
            
            {/* Summary Type Selection */}
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Summary Format
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setSummaryType('bullets')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all ${
                    summaryType === 'bullets'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <List size={16} />
                  Bullet Points
                </button>
                <button
                  onClick={() => setSummaryType('tweet')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 transition-all ${
                    summaryType === 'tweet'
                      ? 'border-blue-500 bg-blue-50 text-blue-700'
                      : 'border-gray-200 hover:border-gray-300 text-gray-600'
                  }`}
                >
                  <Twitter size={16} />
                  Tweet-sized
                </button>
              </div>
            </div>
            
            {/* Summarize Button */}
            <button
              onClick={handleSummarize}
              disabled={isLoading || !article.trim()}
              className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
                  Summarizing...
                </>
              ) : (
                <>
                  <Zap size={20} />
                  Generate Summary
                </>
              )}
            </button>
          </div>

          {/* Output Section */}
          <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              {summaryType === 'tweet' ? (
                <Twitter className="text-purple-500" size={20} />
              ) : (
                <List className="text-purple-500" size={20} />
              )}
              <h2 className="text-xl font-semibold text-gray-800">
                {summaryType === 'tweet' ? 'Tweet Summary' : 'Bullet Point Summary'}
              </h2>
              {summary && (
                <button
                  onClick={handleCopy}
                  className="ml-auto p-2 hover:bg-gray-100 rounded-lg transition-colors"
                  title="Copy to clipboard"
                >
                  {copied ? (
                    <Check className="text-green-500" size={16} />
                  ) : (
                    <Copy className="text-gray-500" size={16} />
                  )}
                </button>
              )}
            </div>
            
            {summary ? (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4 min-h-80">
                  {summaryType === 'tweet' ? (
                    <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                      {summary}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {summary.split('\n').map((point, index) => (
                        <p key={index} className="text-gray-800 leading-relaxed">
                          {point}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
                
                {summaryType === 'tweet' && (
                  <div className="flex justify-between text-sm text-gray-500">
                    <span>Character count: {charCount}/280</span>
                    <span className={charCount > 280 ? 'text-red-500' : 'text-green-500'}>
                      {charCount <= 280 ? '✓ Tweet ready' : '⚠ Too long for tweet'}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-80 text-gray-400">
                <div className="text-center">
                  <FileText size={48} className="mx-auto mb-4 opacity-50" />
                  <p>Your summary will appear here</p>
                  <p className="text-sm mt-1">Paste an article and click "Generate Summary"</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Features */}
        <div className="mt-12 grid md:grid-cols-3 gap-6">
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center border border-gray-100">
            <div className="p-3 bg-blue-100 rounded-full w-fit mx-auto mb-4">
              <Zap className="text-blue-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">AI-Powered</h3>
            <p className="text-gray-600 text-sm">
              Advanced algorithms extract key insights from your articles
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center border border-gray-100">
            <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
              <List className="text-purple-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Multiple Formats</h3>
            <p className="text-gray-600 text-sm">
              Choose between bullet points or tweet-sized summaries
            </p>
          </div>
          
          <div className="bg-white/80 backdrop-blur rounded-2xl p-6 text-center border border-gray-100">
            <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
              <Copy className="text-green-600" size={24} />
            </div>
            <h3 className="font-semibold text-gray-800 mb-2">Easy Sharing</h3>
            <p className="text-gray-600 text-sm">
              Copy summaries with one click for easy sharing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ArticleSummarizer;