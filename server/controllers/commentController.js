const Comment = require('../models/Comment');
const Blog = require('../models/Blog');

// @desc    Get comments for a specific blog post
// @route   GET /api/blogs/:id/comments
// @access  Public
const getComments = async (req, res, next) => {
  try {
    const blogExists = await Blog.findById(req.params.id);
    if (!blogExists) {
      res.status(404);
      throw new Error('Blog post not found');
    }

    const comments = await Comment.find({ blog: req.params.id })
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(comments);
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment to a blog post
// @route   POST /api/blogs/:id/comments
// @access  Private
const addComment = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === '') {
      res.status(400);
      throw new Error('Comment text is required');
    }

    const blog = await Blog.findById(req.params.id);
    if (!blog) {
      res.status(404);
      throw new Error('Blog post not found');
    }

    const comment = await Comment.create({
      blog: req.params.id,
      user: req.user._id,
      text,
    });

    const populatedComment = await Comment.findById(comment._id).populate('user', 'name email');

    res.status(201).json(populatedComment);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete a comment
// @route   DELETE /api/blogs/:blogId/comments/:commentId
// @access  Private
const deleteComment = async (req, res, next) => {
  try {
    const comment = await Comment.findById(req.params.commentId);

    if (!comment) {
      res.status(404);
      throw new Error('Comment not found');
    }

    // Double check it belongs to the correct blog
    if (comment.blog.toString() !== req.params.blogId) {
      res.status(400);
      throw new Error('Comment does not belong to this blog post');
    }

    // Users can only delete their own comments
    if (comment.user.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to delete this comment');
    }

    await comment.deleteOne();

    res.status(200).json({ id: req.params.commentId, message: 'Comment removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getComments,
  addComment,
  deleteComment,
};
