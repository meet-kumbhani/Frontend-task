import chatData from '../data/chat_responses.json';
// import bookingsData from '../../public/api/bookings.json'; // REMOVED: Cannot import from outside src

// Simple state tracking outside of React state (for this simple logic)
// In a real app, this should be passed in or managed via Context/Redux
let currentState = null;

export const getBotResponse = async (userMessage) => {
  const message = userMessage.toLowerCase();

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  // Check for reset/start
  if (chatData.greetings.some(g => message.includes(g))) {
    currentState = null;
    return {
      text: "Hey! How can I assist you today?",
      options: chatData.default.options
    };
  }

  // Handle flow based on current state
  if (currentState === 'service_selection') {
    // Naively accept any valid-looking input for the demo flow
    currentState = chatData.intents.service_selection.response.next_state;
    return chatData.intents.service_selection.response;
  }

  if (currentState === 'date_selection') {
    currentState = chatData.intents.date_selection.response.next_state;
    return chatData.intents.date_selection.response;
  }

  if (currentState === 'time_selection') {
    currentState = null; // End of flow
    return chatData.intents.time_selection.response;
  }

  // Check Intends
  if (chatData.intents.book_appointment.keywords.some(k => message.includes(k))) {
    currentState = chatData.intents.book_appointment.response.next_state;
    return chatData.intents.book_appointment.response;
  }

  if (chatData.intents.explore_services.keywords.some(k => message.includes(k))) {
    return chatData.intents.explore_services.response;
  }

  // Default fallback
  return {
    text: chatData.default.text,
    options: chatData.default.options
  };
};
