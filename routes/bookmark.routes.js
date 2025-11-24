import express from 'express';
import { getBookmarks, toggleBookmark } from '../services/bookmark.service.js';

const router = express.Router();
router.get('/', getBookmarks);
router.post('/toggle', toggleBookmark);

export default router;

