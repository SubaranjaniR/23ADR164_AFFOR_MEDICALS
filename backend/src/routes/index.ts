import { Router } from 'express';
import notificationsRouter from './notifications';
import healthRouter from './health';

const router = Router();

router.use('/notifications', notificationsRouter);
router.use('/', healthRouter);

export default router;
