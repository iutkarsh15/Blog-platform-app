import React, { useState, useEffect, useContext } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import { ArrowLeft, Calendar, User, MessageSquare, Send, Trash2, Tag, Edit } from 'lucide-react';

export default function BlogDetails() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [commentLoading, setCommentLoading] = useState(false);
  const [error, setError] = useState('');
  const [commentError, setCommentError] = useState('');

  useEffect(() => {
    const fetchBlogAndComments = async () => {
      setLoading(true);
      setError('');
      try {
        // Fetch blog post details
        const blogRes = await API.get(`/blogs/${id}`);
        setBlog(blogRes.data);

        // Fetch comments
        const commentsRes = await API.get(`/blogs/${id}/comments`);
        setComments(commentsRes.data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to load blog post details.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogAndComments();
  }, [id]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setCommentLoading(true);
    setCommentError('');
    try {
      const { data } = await API.post(`/blogs/${id}/comments`, { text: newComment });
      setComments([data, ...comments]);
      setNewComment('');
    } catch (err) {
      setCommentError(err.response?.data?.message || 'Failed to submit comment.');
    } finally {
      setCommentLoading(false);
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (window.confirm('Are you sure you want to delete this comment?')) {
      try {
        await API.delete(`/blogs/${id}/comments/${commentId}`);
        setComments(comments.filter((c) => c._id !== commentId));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete comment');
      }
    }
  };

  const handleDeleteBlog = async () => {
    if (window.confirm('Are you sure you want to permanently delete this blog post?')) {
      try {
        await API.delete(`/blogs/${id}`);
        navigate('/blogs');
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete blog');
      }
    }
  };

  if (loading) {
    return (
      <div className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 py-16 animate-pulse">
        <div className="h-6 bg-slate-200 rounded w-1/4 mb-6"></div>
        <div className="h-10 bg-slate-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-slate-200 rounded w-1/3 mb-8"></div>
        <div className="h-64 bg-slate-200 rounded-2xl mb-8"></div>
        <div className="space-y-4">
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-4 bg-slate-200 rounded w-full"></div>
          <div className="h-4 bg-slate-200 rounded w-5/6"></div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center max-w-md shadow-sm">
          <h2 className="text-xl font-bold text-red-800 mb-2">Error Loading Post</h2>
          <p className="text-red-700 text-sm mb-6">{error || 'The blog post you are looking for does not exist.'}</p>
          <Link
            to="/blogs"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-white hover:bg-slate-700 text-sm font-semibold transition"
          >
            <ArrowLeft size={16} />
            Back to Blogs
          </Link>
        </div>
      </div>
    );
  }

  const isAuthor = user && blog.author && blog.author._id === user._id;
  const authorName = blog.author?.name || 'Anonymous';
  const dateFormatted = new Date(blog.createdAt).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <div className="flex-grow max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
      {/* Back link */}
      <Link
        to="/blogs"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 mb-8 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Articles
      </Link>

      {/* Article Header */}
      <header className="mb-8">
        {/* Category Badge */}
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-50 text-brand-700 text-xs font-bold uppercase tracking-wider mb-4">
          <Tag size={12} />
          {blog.category}
        </span>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-5">
          {blog.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4 border-y border-slate-100">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-brand-600 text-white flex items-center justify-center font-bold text-base shadow-sm">
              {authorName.charAt(0).toUpperCase()}
            </div>
            <div>
              <div className="text-sm font-semibold text-slate-800">{authorName}</div>
              <div className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                <Calendar size={12} />
                {dateFormatted}
              </div>
            </div>
          </div>

          {/* Author CRUD controls */}
          {isAuthor && (
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <Link
                to={`/edit-blog/${blog._id}`}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-brand-50 hover:text-brand-700 transition"
              >
                <Edit size={14} />
                Edit Post
              </Link>
              <button
                onClick={handleDeleteBlog}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-red-50 text-red-600 hover:bg-red-100/70 transition"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Cover Image */}
      <div className="aspect-video w-full rounded-2xl overflow-hidden border border-slate-100 shadow-sm mb-10">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=60';
          }}
        />
      </div>

      {/* Article Content */}
      <article className="prose prose-slate max-w-none mb-16">
        {blog.content.split('\n').map((paragraph, index) => {
          if (!paragraph.trim()) return null;
          return (
            <p key={index} className="text-slate-700 text-base sm:text-lg leading-relaxed mb-6 whitespace-pre-line">
              {paragraph}
            </p>
          );
        })}
      </article>

      {/* Comments Section */}
      <section className="border-t border-slate-100 pt-10">
        <div className="flex items-center gap-2 mb-8">
          <MessageSquare className="text-slate-400" size={22} />
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
            Comments ({comments.length})
          </h2>
        </div>

        {/* Comment Form */}
        {user ? (
          <form onSubmit={handleAddComment} className="mb-10 bg-white p-4 rounded-2xl border border-slate-100 shadow-sm">
            <label htmlFor="comment" className="sr-only">Add comment</label>
            <textarea
              id="comment"
              rows={3}
              placeholder="Join the discussion... Type your comment here."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              className="w-full p-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm placeholder:text-slate-400 resize-none"
              required
            ></textarea>
            {commentError && <p className="text-xs text-red-500 mt-2 font-medium">{commentError}</p>}
            <div className="flex justify-end mt-3">
              <button
                type="submit"
                disabled={commentLoading || !newComment.trim()}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 transition"
              >
                {commentLoading ? 'Posting...' : 'Post Comment'}
                <Send size={14} />
              </button>
            </div>
          </form>
        ) : (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 text-center mb-10">
            <p className="text-sm text-slate-500 mb-4">You must be signed in to post a comment.</p>
            <Link
              to="/login"
              className="inline-flex items-center justify-center px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-sm"
            >
              Sign In to Comment
            </Link>
          </div>
        )}

        {/* Comments List */}
        {comments.length > 0 ? (
          <div className="space-y-6">
            {comments.map((comment) => {
              const commenterName = comment.user?.name || 'Anonymous';
              const commentDate = new Date(comment.createdAt).toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
              });
              const isCommentOwner = user && comment.user && (comment.user._id === user._id || comment.user === user._id);

              return (
                <div key={comment._id} className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm transition">
                  <div className="h-8 w-8 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-semibold text-xs flex-shrink-0">
                    {commenterName.charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-grow">
                    <div className="flex justify-between items-start gap-4">
                      <div>
                        <span className="text-sm font-bold text-slate-800">{commenterName}</span>
                        <span className="text-xs text-slate-400 ml-2">{commentDate}</span>
                      </div>
                      {isCommentOwner && (
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          className="p-1 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-50 transition"
                          title="Delete Comment"
                        >
                          <Trash2 size={14} />
                        </button>
                      )}
                    </div>
                    <p className="text-sm text-slate-600 mt-2 leading-relaxed whitespace-pre-line">
                      {comment.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-400">
            <p className="text-sm">No comments yet. Start the conversation!</p>
          </div>
        )}
      </section>
    </div>
  );
}
