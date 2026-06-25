const Blog = require('../models/Blog');

// @desc    Get all blogs (with optional search and category filters)
// @route   GET /api/blogs
// @access  Public
const getBlogs = async (req, res, next) => {
  try {
    const { search, category } = req.query;
    let query = {};

    // Apply category filter if present
    if (category && category !== 'All') {
      query.category = category;
    }

    // Apply search filter if present
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } },
      ];
    }

    // Find blogs and populate author name
    const blogs = await Blog.find(query)
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single blog post details
// @route   GET /api/blogs/:id
// @access  Public
const getBlogById = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id).populate('author', 'name email');

    if (!blog) {
      res.status(404);
      throw new Error('Blog post not found');
    }

    res.status(200).json(blog);
  } catch (error) {
    next(error);
  }
};

// @desc    Create a new blog post
// @route   POST /api/blogs
// @access  Private
const createBlog = async (req, res, next) => {
  try {
    const { title, content, category, coverImage } = req.body;

    if (!title || !content || !category) {
      res.status(400);
      throw new Error('Title, content, and category are required');
    }

    const blogData = {
      title,
      content,
      category,
      author: req.user._id,
    };

    // Only add coverImage if it is not empty
    if (coverImage && coverImage.trim() !== '') {
      blogData.coverImage = coverImage;
    }

    const blog = await Blog.create(blogData);

    const populatedBlog = await Blog.findById(blog._id).populate('author', 'name email');

    res.status(201).json(populatedBlog);
  } catch (error) {
    next(error);
  }
};

// @desc    Update blog post
// @route   PUT /api/blogs/:id
// @access  Private
const updateBlog = async (req, res, next) => {
  try {
    const { title, content, category, coverImage } = req.body;

    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error('Blog post not found');
    }

    // Make sure user owns the blog
    if (blog.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to update this blog');
    }

    blog.title = title || blog.title;
    blog.content = content || blog.content;
    blog.category = category || blog.category;
    if (coverImage !== undefined) {
      blog.coverImage = coverImage.trim() !== '' ? coverImage : undefined;
    }

    const updatedBlog = await blog.save();
    const populatedBlog = await Blog.findById(updatedBlog._id).populate('author', 'name email');

    res.status(200).json(populatedBlog);
  } catch (error) {
    next(error);
  }
};

// @desc    Delete blog post
// @route   DELETE /api/blogs/:id
// @access  Private
const deleteBlog = async (req, res, next) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      res.status(404);
      throw new Error('Blog post not found');
    }

    // Make sure user owns the blog
    if (blog.author.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('User not authorized to delete this blog');
    }

    // Delete associated comments
    const Comment = require('../models/Comment');
    await Comment.deleteMany({ blog: blog._id });

    await blog.deleteOne();

    res.status(200).json({ id: req.params.id, message: 'Blog and its comments removed' });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user's own blogs
// @route   GET /api/blogs/user/my-blogs
// @access  Private
const getMyBlogs = async (req, res, next) => {
  try {
    const blogs = await Blog.find({ author: req.user._id })
      .populate('author', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json(blogs);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getBlogs,
  getBlogById,
  createBlog,
  updateBlog,
  deleteBlog,
  getMyBlogs,
};
