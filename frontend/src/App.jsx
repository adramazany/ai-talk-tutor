import { useState, useEffect } from 'react';
import { MessageSquare, RotateCcw } from 'lucide-react';
import ScenarioSelector from './components/ScenarioSelector';
import ChatInterface from './components/ChatInterface';
import CorrectionPanel from './components/CorrectionPanel';
import { getScenarios } from './api/dialogue';

function App() {
  const [scenarios, setScenarios] = useState([]);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadScenarios();
  }, []);

  const loadScenarios = async () => {
    try {
      const data = await getScenarios();
      setScenarios(data.scenarios);
    } catch (error) {
      console.error('Failed to load scenarios:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetConversation = () => {
    setConversationHistory([]);
  };

  const handleScenarioSelect = (scenarioId) => {
    setSelectedScenario(scenarioId);
    setConversationHistory([]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-primary-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Talk Tutor</h1>
              <p className="text-gray-600 text-sm">Practice English conversation with AI</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading scenarios...</p>
          </div>
        ) : (
          <>
            <section className="mb-8">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Choose a Scenario</h2>
              <ScenarioSelector
                scenarios={scenarios}
                selectedScenario={selectedScenario}
                onSelect={handleScenarioSelect}
              />
            </section>

            {selectedScenario && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold text-gray-800">Conversation</h2>
                    <button
                      onClick={handleResetConversation}
                      className="btn-secondary text-sm flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Reset
                    </button>
                  </div>
                  <ChatInterface
                    scenario={selectedScenario}
                    conversationHistory={conversationHistory}
                    setConversationHistory={setConversationHistory}
                  />
                </div>

                <div>
                  <CorrectionPanel conversationHistory={conversationHistory} />
                </div>
              </div>
            )}
          </>
        )}
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center text-gray-600 text-sm">
          <p>AI Talk Tutor - Practice English conversation with AI assistance</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
