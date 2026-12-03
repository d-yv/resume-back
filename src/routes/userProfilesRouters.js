import { Router } from 'express';
import {
  getAllUsersProfiles,
  getUserProfileById,
} from '../controller/userProfileController.js';

const router = Router();

router.get('/profiles', getAllUsersProfiles);
router.get('/profiles/:userId', getUserProfileById);

export default router;
