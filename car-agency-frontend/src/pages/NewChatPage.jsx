import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersAPI, chatAPI } from '../utils/api';
import { useAuth } from '../context/AuthContext';

export const NewChatPage = () => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAgents = async () => {
      try {
        const res = await usersAPI.getAgents();
        setAgents(res.data);
      } catch (err) {
        console.error('Failed to fetch agents', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAgents();
  }, []);

  const startChat = async (agent) => {
    try {
      const res = await chatAPI.getOrCreateConversation({
        customerId: user.id,
        agentId: agent.id,
      });
      navigate(`/chat/${res.data.id}`);
    } catch (err) {
      console.error('Failed to start chat', err);
    }
  };

  if (loading) return <div className="text-center py-12">Loading agents...</div>;

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h1 className="text-3xl font-bold mb-6">Start New Chat</h1>
        {agents.length === 0 ? (
          <div className="bg-white p-6 rounded shadow text-center">No agents available</div>
        ) : (
          <div className="space-y-4">
            {agents.map((a) => (
              <div key={a.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
                <div>
                  <div className="font-bold">{a.name}</div>
                  <div className="text-sm text-gray-600">{a.email}</div>
                </div>
                <button onClick={() => startChat(a)} className="bg-primary text-white px-4 py-2 rounded">
                  Start Chat
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
