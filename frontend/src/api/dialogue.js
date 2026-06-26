import api from './client';

export const getScenarios = async () => {
  const response = await api.get('/dialogue/scenarios');
  return response.data;
};

export const sendDialogueMessage = async (scenario, userMessage, conversationHistory) => {
  const response = await api.post('/dialogue/chat', {
    scenario,
    user_message: userMessage,
    conversation_history: conversationHistory,
  });
  return response.data;
};
