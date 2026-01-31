import { Request, Response } from 'express';
import prisma from '../prisma';

export const createCar = async (req: Request, res: Response) => {
  try {
    const { make, model, year, price, color, mileage, fuelType, transmission, description } = req.body;

    const car = await prisma.car.create({
      data: {
        make,
        model,
        year,
        price,
        color,
        mileage,
        fuelType,
        transmission,
        description,
        agentId: req.user?.userId!,
      },
      include: { agent: true },
    });

    res.status(201).json({ message: 'Car added successfully', car });
  } catch (error) {
    console.error('Create car error:', error);
    res.status(500).json({ error: 'Failed to create car' });
  }
};

export const getAllCars = async (req: Request, res: Response) => {
  try {
    const cars = await prisma.car.findMany({
      where: { available: true },
      include: {
        agent: {
          select: { id: true, name: true, email: true, phoneNumber: true },
        },
      },
    });
    res.json(cars);
  } catch (error) {
    console.error('Get all cars error:', error);
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
};

export const getCarById = async (req: Request, res: Response) => {
  try {
    const car = await prisma.car.findUnique({
      where: { id: req.params.id },
      include: {
        agent: {
          select: { id: true, name: true, email: true, phoneNumber: true },
        },
      },
    });

    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }
    res.json(car);
  } catch (error) {
    console.error('Get car error:', error);
    res.status(500).json({ error: 'Failed to fetch car' });
  }
};

export const getAgentCars = async (req: Request, res: Response) => {
  try {
    const cars = await prisma.car.findMany({
      where: { agentId: req.user?.userId! },
    });
    res.json(cars);
  } catch (error) {
    console.error('Get agent cars error:', error);
    res.status(500).json({ error: 'Failed to fetch cars' });
  }
};

export const updateCar = async (req: Request, res: Response) => {
  try {
    const car = await prisma.car.findUnique({
      where: { id: req.params.id },
    });

    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }

    if (car.agentId !== req.user?.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    const updatedCar = await prisma.car.update({
      where: { id: req.params.id },
      data: req.body,
    });

    res.json({ message: 'Car updated successfully', car: updatedCar });
  } catch (error) {
    console.error('Update car error:', error);
    res.status(500).json({ error: 'Failed to update car' });
  }
};

export const deleteCar = async (req: Request, res: Response) => {
  try {
    const car = await prisma.car.findUnique({
      where: { id: req.params.id },
    });

    if (!car) {
      return res.status(404).json({ error: 'Car not found' });
    }

    if (car.agentId !== req.user?.userId) {
      return res.status(403).json({ error: 'Unauthorized' });
    }

    await prisma.car.delete({
      where: { id: req.params.id },
    });

    res.json({ message: 'Car deleted successfully' });
  } catch (error) {
    console.error('Delete car error:', error);
    res.status(500).json({ error: 'Failed to delete car' });
  }
};
