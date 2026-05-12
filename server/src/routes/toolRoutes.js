import { Router } from 'express';
import { createTool, deleteTool, getTool, listTools, updateTool } from '../controllers/toolController.js';
import { requireAuth, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', listTools);
router.get('/:id', getTool);
router.post('/', requireAuth, requireAdmin, createTool);
router.put('/:id', requireAuth, requireAdmin, updateTool);
router.delete('/:id', requireAuth, requireAdmin, deleteTool);

export default router;
