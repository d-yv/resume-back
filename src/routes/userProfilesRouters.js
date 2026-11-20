import { Router } from 'express';
import {
  getAllUsersProfiles,
  getUserProfileById,
} from '../controller/userProfileController.js';

const router = Router();

router.get('/profiles', getAllUsersProfiles);
router.get('/:id/profile', getUserProfileById);

export default router;
