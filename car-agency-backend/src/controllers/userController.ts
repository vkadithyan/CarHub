import { Request, Response } from 'express';
import prisma from '../prisma';

export const getAgents = async (req: Request, res: Response) => {
  try {
    const agents = await prisma.user.findMany({
      where: { role: 'agent' },
      select: { id: true, name: true, email: true, phoneNumber: true },
    });
    res.json(agents);
  } catch (error) {
    console.error('Get agents error:', error);
    res.status(500).json({ error: 'Failed to fetch agents' });
  }
};
