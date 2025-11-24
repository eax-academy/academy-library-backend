import express from 'express';
import multer from 'multer';
import {
  getAllResources,
  getResourceById,
  uploadResource
} from '../services/resource.service.js';

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.get('/', getAllResources);
router.get('/:id', getResourceById);
router.post('/upload', upload.single('file'), uploadResource);

export default router;
