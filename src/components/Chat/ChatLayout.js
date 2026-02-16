import React, { useState } from 'react';
import Sidebar from './Sidebar';
import ChatArea from './ChatArea';

const ChatLayout = () => {
     const [resetKey, setResetKey] = useState(0);

     const handleNewChat = () => {
          setResetKey(prev => prev + 1);
     };

     return (
          <div className="chat-layout">
               <Sidebar onNewChat={handleNewChat} />
               <div className="chat-main">
                    {/* Pass resetKey to force re-mounting or clearing state if we were using a real state manager */}
                    <ChatArea key={resetKey} />
               </div>
          </div>
     );
};

export default ChatLayout;
