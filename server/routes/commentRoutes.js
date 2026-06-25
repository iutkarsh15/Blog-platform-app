const express = require('express');
const router = express.Router();
const { getComments, addComment, deleteComment } = require('../controllers/commentController');
const { protect } = require('../middleware/authMiddleware');

// Note: Since these routes are mounted on '/api/blogs' in server.js:
// POST /api/blogs/:id/comments -> router.post('/:id/comments')
// DELETE /api/blogs/:blogId/comments/:commentId -> router.delete('/:blogId/comments/:commentId')
router.route('/:id/comments')
  .get(getComments)
  .post(protect, addComment);

router.delete('/:blogId/comments/:commentId', protect, deleteComment);

module.exports = router;
