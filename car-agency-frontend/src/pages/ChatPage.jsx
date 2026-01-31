import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import { chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { useChat } from '../context/ChatContext';
import { Send } from 'lucide-react';

export const ChatPage = () => {
  const { conversationId } = useParams();
  const { user } = useAuth();
  const { sendMessage, emitTyping, emitStopTyping } = useChat();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [typing, setTyping] = useState(false);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const typingTimeoutRef = useRef(null);

  useEffect(() => {
    fetchMessages();
  }, [conversationId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const response = await chatAPI.getMessages(conversationId);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to fetch messages:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    setInputMessage(e.target.value);

    if (!typing) {
      setTyping(true);
      emitTyping(conversationId);
    }

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setTyping(false);
      emitStopTyping(conversationId);
    }, 3000);
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputMessage.trim()) return;

    try {
      // send via socket + persist via API inside ChatContext.sendMessage
      await sendMessage(conversationId, inputMessage);
      setMessages([
        ...messages,
        {
          id: Date.now().toString(),
          senderId: user.id,
          message: inputMessage,
          timestamp: new Date(),
        },
      ]);
      setInputMessage('');
      setTyping(false);
      emitStopTyping(conversationId);
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  if (loading) return <div className="text-center py-12">Loading chat...</div>;

  return (
    <div className="h-screen bg-light flex flex-col">
      <div className="bg-primary text-white p-4 shadow">
        <h1 className="text-2xl font-bold">Chat with Agent</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            <p>No messages yet. Start the conversation!</p>
          </div>
        )}

        {messages.map((message, index) => {
          const isSender = message.senderId === user.id;
          return (
            <div key={message._id || index} className={`flex ${isSender ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  isSender
                    ? 'bg-primary text-white rounded-br-none'
                    : 'bg-white border border-gray-300 rounded-bl-none'
                }`}
              >
                <p className="break-words">{message.message}</p>
                <span className={`text-xs mt-1 block ${isSender ? 'text-blue-100' : 'text-gray-500'}`}>
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSendMessage} className="bg-white border-t p-4 flex gap-2">
        <input
          type="text"
          value={inputMessage}
          onChange={handleInputChange}
          placeholder="Type a message..."
          className="flex-1 border rounded-lg px-4 py-2 outline-none focus:border-primary"
        />
        <button
          type="submit"
          className="bg-secondary hover:bg-red-700 text-white px-4 py-2 rounded-lg transition flex items-center gap-2"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
  );
};
