import React from 'react';
import { Copy, ThumbsUp, ThumbsDown, Volume2, RotateCcw } from 'lucide-react';

const ChatMessage = ({ message }) => {
     const isUser = message.sender === 'user';

     return (
          <div className={`message ${isUser ? 'user' : 'bot'}`}>
               <div className="message-content">
                    {message.text && <div style={{ whiteSpace: 'pre-wrap' }}>{message.text}</div>}

                    {/* Render List if present */}
                    {message.list && (
                         <div className="bot-options">
                              {message.list.map((item, idx) => (
                                   <div key={idx} className="bot-list-item">{item}</div>
                              ))}
                         </div>
                    )}

                    {/* Render Clickable Options/Pills if present */}
                    {message.options && (
                         <div className="pill-options">
                              {message.options.map((opt, idx) => (
                                   <div key={idx} className="pill" onClick={() => message.onOptionClick && message.onOptionClick(opt)}>
                                        {opt}
                                   </div>
                              ))}
                         </div>
                    )}
               </div>

               {/* Bot Actions (only for bot) */}
               {!isUser && (
                    <div className="message-actions">
                         <Copy size={14} className="action-icon" />
                         <ThumbsUp size={14} className="action-icon" />
                         <ThumbsDown size={14} className="action-icon" />
                         <Volume2 size={14} className="action-icon" />
                         <RotateCcw size={14} className="action-icon" />
                    </div>
               )}
          </div>
     );
};

export default ChatMessage;
