import { Request, Response } from 'express';
import prisma from '../prisma';

export const getConversations = async (req: Request, res: Response) => {
  try {
    const userId = req.user?.userId;
    const conversations = await prisma.conversation.findMany({
      where: {
        OR: [{ customerId: userId }, { agentId: userId }],
      },
      include: {
        customer: {
          select: { id: true, name: true, email: true },
        },
        agent: {
          select: { id: true, name: true, email: true },
        },
        car: {
          select: { id: true, make: true, model: true, year: true },
        },
      },
      orderBy: { updatedAt: 'desc' },
    });

    res.json(conversations);
  } catch (error) {
    console.error('Get conversations error:', error);
    res.status(500).json({ error: 'Failed to fetch conversations' });
  }
};

export const getOrCreateConversation = async (req: Request, res: Response) => {
  try {
    const { agentId, customerId, carId } = req.body;

    let conversation = await prisma.conversation.findFirst({
      where: {
        customerId,
        agentId,
      },
    });

    if (!conversation) {
      conversation = await prisma.conversation.create({
        data: {
          customerId,
          agentId,
          carId,
        },
        include: {
          customer: {
            select: { id: true, name: true, email: true },
          },
          agent: {
            select: { id: true, name: true, email: true },
          },
        },
      });
    }

    res.json(conversation);
  } catch (error) {
    console.error('Create conversation error:', error);
    res.status(500).json({ error: 'Failed to create conversation' });
  }
};

export const getMessages = async (req: Request, res: Response) => {
  try {
    const { conversationId } = req.params;

    const messages = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { timestamp: 'asc' },
    });
    res.json(messages);
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ error: 'Failed to fetch messages' });
  }
};

export const sendMessage = async (req: Request, res: Response) => {
  try {
    const { conversationId, message } = req.body;

    const newMessage = await prisma.message.create({
      data: {
        conversationId,
        senderId: req.user?.userId!,
        senderRole: req.user?.role!,
        message,
      },
    });

    await prisma.conversation.update({
      where: { id: conversationId },
      data: {
        lastMessage: message,
        lastMessageTime: new Date(),
      },
    });

    res.status(201).json(newMessage);
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ error: 'Failed to send message' });
  }
};
