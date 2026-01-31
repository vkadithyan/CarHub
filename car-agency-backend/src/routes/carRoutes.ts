import { Router } from 'express';
import {
  createCar,
  getAllCars,
  getCarById,
  getAgentCars,
  updateCar,
  deleteCar,
} from '../controllers/carController';
import { authMiddleware, roleMiddleware } from '../middleware/auth';

const router = Router();

router.get('/', getAllCars);
router.get('/:id', getCarById);

router.post('/', authMiddleware, roleMiddleware(['agent']), createCar);
router.get('/agent/my-cars', authMiddleware, roleMiddleware(['agent']), getAgentCars);
router.put('/:id', authMiddleware, roleMiddleware(['agent']), updateCar);
router.delete('/:id', authMiddleware, roleMiddleware(['agent']), deleteCar);

export default router;
