import express from 'express';
import { Register , Login , Logout , getmeController} from '../controllers/auth.controller.js';
import { authUser } from '../middlewares/auth.middleware.js';

const router = express.Router();


/**
 * @route POST /api/auth/register
 * @desc Register a new user
 * @access Public
 */
router.post('/register', Register);
router.post('/login', Login);
router.post('/logout', Logout);
router.get('/get-me', authUser, getmeController);

export default router;