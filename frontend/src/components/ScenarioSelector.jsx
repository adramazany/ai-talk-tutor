import { MessageSquare, ShoppingCart, PartyPopper, User, UtensilsCrossed, Briefcase } from 'lucide-react';

const scenarioIcons = {
  shopping: ShoppingCart,
  party: PartyPopper,
  dentist: User,
  restaurant: UtensilsCrossed,
  job_interview: Briefcase,
};

export default function ScenarioSelector({ scenarios, selectedScenario, onSelect }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
      {scenarios.map((scenario) => {
        const Icon = scenarioIcons[scenario.id] || MessageSquare;
        const isSelected = selectedScenario === scenario.id;
        
        return (
          <button
            key={scenario.id}
            onClick={() => onSelect(scenario.id)}
            className={`card p-4 text-left transition-all duration-200 hover:shadow-lg ${
              isSelected ? 'ring-2 ring-primary-500 bg-primary-50' : ''
            }`}
          >
            <div className="flex items-center gap-3 mb-2">
              <Icon className={`w-6 h-6 ${isSelected ? 'text-primary-600' : 'text-gray-600'}`} />
              <h3 className="font-semibold text-lg">{scenario.name}</h3>
            </div>
            <p className="text-gray-600 text-sm">{scenario.description}</p>
          </button>
        );
      })}
    </div>
  );
}
