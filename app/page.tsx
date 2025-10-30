'use client';
import { useState } from 'react';
import { satProblems } from './problems';

export default function Home() {
  const [problem, setProblem] = useState('');
  const [answer, setAnswer] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);
  const [currentProblem, setCurrentProblem] = useState<any>(null);
  const [showAnswer, setShowAnswer] = useState(false);

 const getRandomProblem = () => {
  const randomIndex = Math.floor(Math.random() * satProblems.length);
  const randomProblem = satProblems[randomIndex];
  setCurrentProblem(randomProblem);
  setProblem(randomProblem.question);  // This line is KEY
  setAnswer('');
  setExplanation('');
  setShowAnswer(false);
};

  const handleSubmit = async () => {
    setLoading(true);
    setExplanation('');
    
    try {
      const response = await fetch('/api/explain', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          problem: currentProblem ? currentProblem.question : problem, 
          answer,
          correctAnswer: currentProblem?.correctAnswer 
        })
      });
      
      const data = await response.json();
      setExplanation(data.explanation);
    } catch (error) {
      setExplanation('Error: ' + (error as any).message);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-indigo-900 mb-2">PrepGenius</h1>
        <p className="text-gray-600 mb-8">AI SAT Math Tutor - Day 2</p>
        
        {/* NEW: Random Problem Button */}
        <div className="mb-6">
          <button
            onClick={getRandomProblem}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-medium hover:bg-green-700 mb-4"
          >
            🎲 Give Me a Random Practice Problem
          </button>
        </div>

        {currentProblem && (
          <div className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-4 mb-6">
            <div className="flex justify-between items-start mb-2">
              <span className="text-sm font-medium text-yellow-800 bg-yellow-200 px-2 py-1 rounded">
                {currentProblem.category}
              </span>
              <button
                onClick={() => setShowAnswer(!showAnswer)}
                className="text-sm text-yellow-800 hover:text-yellow-900 underline"
              >
                {showAnswer ? 'Hide Answer' : 'Show Answer'}
              </button>
            </div>
            <p className="text-lg font-medium text-gray-800 mb-2">
              {currentProblem.question}
            </p>
            {showAnswer && (
              <p className="text-sm text-green-700 font-medium">
                ✓ Correct Answer: {currentProblem.correctAnswer}
              </p>
            )}
          </div>
        )}
        
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {currentProblem ? 'Your answer:' : 'Or paste your own SAT problem:'}
          </label>
          
          {!currentProblem && (
            <textarea
              className="w-full p-3 border border-gray-300 rounded-lg mb-4 h-32"
              value={problem}
              onChange={(e) => setProblem(e.target.value)}
              placeholder="Example: If 2x + 5 = 15, what is x?"
            />
          )}
          
          <input
            type="text"
            className="w-full p-3 border border-gray-300 rounded-lg mb-4"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Your answer"
          />
          
          <button
            onClick={handleSubmit}
            disabled={loading || !problem || !answer}
            className="w-full bg-indigo-600 text-white py-3 rounded-lg font-medium hover:bg-indigo-700 disabled:bg-gray-400"
          >
            {loading ? 'Thinking...' : 'Check My Answer'}
          </button>
        </div>
        
        {explanation && (
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h2 className="text-xl font-bold text-indigo-900 mb-3">Explanation:</h2>
            <div className="text-gray-700 whitespace-pre-wrap">{explanation}</div>
          </div>
        )}
      </div>
    </div>
  );
}