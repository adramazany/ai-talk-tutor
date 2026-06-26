import { useState, useEffect, useRef } from 'react';
import { MessageSquare, RotateCcw, ChevronDown, ShoppingCart, PartyPopper, User, UtensilsCrossed, Briefcase } from 'lucide-react';
import ChatInterface from './components/ChatInterface';
import CorrectionPanel from './components/CorrectionPanel';
import { getScenarios } from './api/dialogue';

function App() {
  const [scenarios, setScenarios] = useState([]);
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [conversationHistory, setConversationHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    loadScenarios();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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
    setIsDropdownOpen(false);
  };

  const scenarioIcons = {
    shopping: ShoppingCart,
    party: PartyPopper,
    dentist: User,
    restaurant: UtensilsCrossed,
    job_interview: Briefcase,
  };

  const getSelectedScenarioName = () => {
    const scenario = scenarios.find(s => s.id === selectedScenario);
    return scenario ? scenario.name : 'Select Scenario';
  };

  const getSelectedScenarioIcon = () => {
    if (!selectedScenario) return MessageSquare;
    return scenarioIcons[selectedScenario] || MessageSquare;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-8 h-8 text-primary-600" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">AI Talk Tutor</h1>
                <p className="text-gray-600 text-sm">Practice English conversation with AI</p>
              </div>
            </div>
            
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
              >
                {(() => {
                  const Icon = getSelectedScenarioIcon();
                  return <Icon className="w-5 h-5 text-gray-700" />;
                })()}
                <span className="text-gray-700 font-medium">{getSelectedScenarioName()}</span>
                <ChevronDown className={`w-4 h-4 text-gray-700 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>
              
              {isDropdownOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 z-50">
                  <div className="p-2">
                    {scenarios.map((scenario) => {
                      const Icon = scenarioIcons[scenario.id] || MessageSquare;
                      const isSelected = selectedScenario === scenario.id;
                      
                      return (
                        <button
                          key={scenario.id}
                          onClick={() => handleScenarioSelect(scenario.id)}
                          className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-left transition-colors ${
                            isSelected ? 'bg-primary-50 text-primary-700' : 'hover:bg-gray-100 text-gray-700'
                          }`}
                        >
                          <Icon className="w-5 h-5" />
                          <div>
                            <p className="font-medium">{scenario.name}</p>
                            <p className="text-xs opacity-75">{scenario.description}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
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
            {!selectedScenario ? (
              <div className="text-center py-16">
                <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-gray-700 mb-2">Select a Scenario to Start</h2>
                <p className="text-gray-500">Choose a conversation scenario from the menu above to practice English</p>
              </div>
            ) : (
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
