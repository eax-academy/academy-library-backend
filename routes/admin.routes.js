import express from 'express';
import { approveResource, featureResource } from '../services/admin.service.js';

const router = express.Router();
router.patch('/approve/:id', approveResource);
router.patch('/feature/:id', featureResource);

export default router;
