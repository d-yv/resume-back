import { Router } from 'express';
import {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  updateUserAvatar,
  deleteUser,
} from '../controller/userController.js';
import { objectIdValidatorSchema } from '../validations/idValidation.js';
import { userValidationSchema } from '../validations/userValidation.js';
import { authenticate } from '../middleware/authenticate.js';

const router = Router();

router.get('/users', getAllUsers);
router.post('/users', userValidationSchema, createUser);

router.patch(
  '/users/me/avatar',
  authenticate,
  userValidationSchema,
  updateUserAvatar,
);

router.get('/users/:userId', objectIdValidatorSchema, getUserById);

router.patch(
  '/users/:userId',
  authenticate,
  objectIdValidatorSchema,
  updateUser,
);

router.delete(
  '/users/:userId',
  authenticate,
  objectIdValidatorSchema,
  deleteUser,
);

export default router;
