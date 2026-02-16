import React, { useState, useRef, useEffect } from 'react';
import { Settings, User, Mic, AudioLines, Plus } from 'lucide-react';
import SuggestionCards from './SuggestionCards';
import ChatMessage from './ChatMessage';
import { getBotResponse } from '../../utils/chatLogic';

const ChatArea = () => {
     const [messages, setMessages] = useState([]);
     const [input, setInput] = useState('');
     const [isLoading, setIsLoading] = useState(false);
     const messagesEndRef = useRef(null);

     const scrollToBottom = () => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
     };

     useEffect(() => {
          scrollToBottom();
     }, [messages]);

     const handleSend = async (text) => {
          if (!text.trim()) return;

          const userMsg = { sender: 'user', text: text };
          setMessages(prev => [...prev, userMsg]);
          setInput('');
          setIsLoading(true);

          try {
               const response = await getBotResponse(text);

               // Transform response options to include onclick handler
               const botMsg = {
                    sender: 'bot',
                    text: response.text,
                    list: response.list,
                    options: response.options,
                    onOptionClick: handleSend // Allow clicking options to send message
               };

               setMessages(prev => [...prev, botMsg]);
          } catch (error) {
               console.error("Error getting response", error);
          } finally {
               setIsLoading(false);
          }
     };

     const handleKeyDown = (e) => {
          if (e.key === 'Enter') {
               handleSend(input);
          }
     };

     return (
          <div className="chat-main">
               {/* Header */}
               <div className="chat-header">
                    <Settings size={20} color="#333" />
                    <div style={{ width: 30, height: 30, borderRadius: '50%', backgroundColor: '#eee', overflow: 'hidden' }}>
                         {/* Placeholder Avatar */}
                         <User size={30} color="#666" />
                    </div>
               </div>

               {/* Messages Area OR Empty State */}
               <div className="messages-container">
                    {messages.length === 0 ? (
                         <div className="empty-state">
                              <h2>Hey! How can I assist you today?</h2>
                              <SuggestionCards onSelect={handleSend} />
                         </div>
                    ) : (
                         <>
                              {messages.map((msg, index) => (
                                   <ChatMessage key={index} message={msg} />
                              ))}
                              {isLoading && <div className="message bot">...</div>}
                              <div ref={messagesEndRef} />
                         </>
                    )}
               </div>

               <div className="input-area">
                    <div className="input-box">
                         <input
                              type="text"
                              className="chat-input-field"
                              placeholder="Browse help topics"
                              value={input}
                              onChange={(e) => setInput(e.target.value)}
                              onKeyDown={handleKeyDown}
                         />
                         <div className="input-bottom-controls">
                              <button className="icon-btn">
                                   <Plus size={20} />
                              </button>
                              <div className='d-flex align-items-center gap-2'>
                                   <button className="icon-btn">
                                        <Mic size={20} />
                                   </button>
                                   <button className="icon-btn">
                                        <AudioLines size={20} />
                                   </button>
                              </div>
                         </div>
                    </div>
               </div>
          </div >
     );
};

export default ChatArea;
