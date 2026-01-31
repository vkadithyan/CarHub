import React, { createContext, useContext, useState, useEffect } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';
import { chatAPI } from '../utils/api';

const ChatContext = createContext();

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within ChatProvider');
  }
  return context;
};

export const ChatProvider = ({ children }) => {
  const { user, token } = useAuth();
  const [socket, setSocket] = useState(null);
  const [messages, setMessages] = useState({});
  const [typing, setTyping] = useState({});

  useEffect(() => {
    if (token && user) {
      const newSocket = io('http://localhost:5000', {
        auth: {
          token: token,
        },
      });

      newSocket.on('connect', () => {
        newSocket.emit('user_connected', user.id);
      });

      newSocket.on('receive_message', (data) => {
        const conversationId = data.conversationId || 'default';
        setMessages((prev) => ({
          ...prev,
          [conversationId]: [...(prev[conversationId] || []), data],
        }));
      });

      newSocket.on('user_typing', (data) => {
        setTyping((prev) => ({
          ...prev,
          [data.userId]: true,
        }));
      });

      newSocket.on('user_stop_typing', (data) => {
        setTyping((prev) => ({
          ...prev,
          [data.userId]: false,
        }));
      });

      setSocket(newSocket);

      return () => {
        newSocket.disconnect();
      };
    }
  }, [token, user]);

  const sendMessage = async (conversationId, message) => {
    // emit via socket for realtime delivery
    if (socket && socket.connected) {
      socket.emit('send_message', {
        conversationId,
        senderId: user?.id,
        message,
      });
    }

    // persist via API (fire-and-forget)
    try {
      await chatAPI.sendMessage({ conversationId, message });
    } catch (err) {
      console.error('Failed to persist message via API:', err);
    }
  };

  const emitTyping = (conversationId) => {
    if (socket && socket.connected) {
      socket.emit('typing', {
        conversationId,
        userId: user?.id,
      });
    }
  };

  const emitStopTyping = (conversationId) => {
    if (socket && socket.connected) {
      socket.emit('stop_typing', {
        conversationId,
        userId: user?.id,
      });
    }
  };

  return (
    <ChatContext.Provider value={{ socket, messages, typing, sendMessage, emitTyping, emitStopTyping }}>
      {children}
    </ChatContext.Provider>
  );
};
