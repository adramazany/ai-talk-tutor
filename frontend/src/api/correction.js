import api from './client';

export const correctDialogue = async (userMessage, context = 'general conversation') => {
  const response = await api.post('/correction/correct', {
    user_message: userMessage,
    context,
  });
  return response.data;
};
