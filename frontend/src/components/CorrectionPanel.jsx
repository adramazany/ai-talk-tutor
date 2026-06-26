import { useState } from 'react';
import { Sparkles, Loader2, X } from 'lucide-react';
import { correctDialogue } from '../api/correction';

export default function CorrectionPanel({ conversationHistory }) {
  const [corrections, setCorrections] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleCorrect = async (userMessage, index) => {
    setIsLoading(true);
    try {
      const result = await correctDialogue(userMessage, 'English conversation practice');
      setCorrections((prev) => [...prev, { ...result, index }]);
    } catch (error) {
      console.error('Error correcting dialogue:', error);
      alert('Failed to correct dialogue. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const removeCorrection = (index) => {
    setCorrections((prev) => prev.filter((c) => c.index !== index));
  };

  const userMessages = conversationHistory.filter((msg) => msg.role === 'user');

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
        <Sparkles className="w-6 h-6 text-primary-600" />
        Dialogue Corrections
      </h2>
      
      {userMessages.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          Start a conversation to see corrections for your messages.
        </p>
      ) : (
        <div className="space-y-4">
          {userMessages.map((msg, index) => {
            const correction = corrections.find((c) => c.index === index);
            
            return (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <p className="text-sm font-medium text-gray-700">Your message:</p>
                  {!correction && (
                    <button
                      onClick={() => handleCorrect(msg.content, index)}
                      disabled={isLoading}
                      className="text-primary-600 hover:text-primary-700 text-sm font-medium disabled:opacity-50 flex items-center gap-1"
                    >
                      {isLoading ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Sparkles className="w-4 h-4" />
                      )}
                      Correct
                    </button>
                  )}
                  {correction && (
                    <button
                      onClick={() => removeCorrection(index)}
                      className="text-gray-400 hover:text-gray-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-gray-900 mb-3">{msg.content}</p>
                
                {correction && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 space-y-2">
                    <div>
                      <p className="text-sm font-medium text-green-800">Corrected version:</p>
                      <p className="text-green-900">{correction.corrected}</p>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-green-800">Explanation:</p>
                      <p className="text-green-700 text-sm">{correction.explanation}</p>
                    </div>
                    {correction.improvements.length > 0 && (
                      <div>
                        <p className="text-sm font-medium text-green-800">Improvements:</p>
                        <ul className="list-disc list-inside text-green-700 text-sm">
                          {correction.improvements.map((improvement, i) => (
                            <li key={i}>{improvement}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
