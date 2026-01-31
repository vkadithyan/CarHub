import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import { MessageSquare } from 'lucide-react';

export const ChatListPage = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    fetchConversations();
    const interval = setInterval(fetchConversations, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchConversations = async () => {
    try {
      const response = await chatAPI.getConversations();
      setConversations(response.data);
    } catch (error) {
      console.error('Failed to fetch conversations:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center py-12">Loading conversations...</div>;

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-4xl font-bold mb-8">Messages</h1>

        {conversations.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <p className="text-xl text-gray-600">No conversations yet</p>
            <Link to="/chat/new" className="text-primary font-bold hover:underline mt-4 inline-block">
              Start a new chat
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {conversations.map((conversation) => {
              const isCustomer = conversation.customer.id === user.id;
              const otherUser = isCustomer ? conversation.agent : conversation.customer;

              return (
                <Link
                  key={conversation.id}
                  to={`/chat/${conversation.id}`}
                  className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition block"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-lg">{otherUser.name}</h3>
                    <span className="text-xs text-gray-500">
                      {new Date(conversation.lastMessageTime || conversation.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-600 truncate">{conversation.lastMessage || 'No messages yet'}</p>
                  {conversation.car && (
                    <div className="mt-2 text-sm text-gray-500">
                      Regarding: {conversation.car.make} {conversation.car.model} ({conversation.car.year})
                    </div>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
