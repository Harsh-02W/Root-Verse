import { Router } from 'express';
import { createBlog, deleteBlog, getBlog, listBlogs, updateBlog } from '../controllers/blogController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', listBlogs);
router.get('/:id', getBlog);
router.post('/', requireAuth, requireAdmin, createBlog);
router.put('/:id', requireAuth, requireAdmin, updateBlog);
router.delete('/:id', requireAuth, requireAdmin, deleteBlog);

export default router;
