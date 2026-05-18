import { Router } from 'express';
import { notificationsController } from '../controllers/notificationsController';

const router = Router();

router.get('/top', notificationsController.getTopNotifications);

export default router;
