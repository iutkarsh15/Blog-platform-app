import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import { Edit3, Image, Tag, ArrowLeft, Save, AlertCircle } from 'lucide-react';

const CATEGORIES = ['Technology', 'Lifestyle', 'Travel', 'Business', 'Food', 'Health'];

export default function EditBlog() {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [coverImage, setCoverImage] = useState('');
  
  const [initialLoading, setInitialLoading] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlogDetails = async () => {
      setInitialLoading(true);
      setError('');
      try {
        const { data } = await API.get(`/blogs/${id}`);
        
        // Double check authorization: make sure owner matches
        if (data.author && data.author._id !== user?._id) {
          setError('You are not authorized to edit this article.');
          setInitialLoading(false);
          return;
        }

        setTitle(data.title);
        setContent(data.content);
        setCategory(data.category);
        setCoverImage(data.coverImage || '');
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to fetch article details.');
      } finally {
        setInitialLoading(false);
      }
    };

    if (user) {
      fetchBlogDetails();
    }
  }, [id, user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !category) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const updatedPayload = { title, content, category };
      // Always send coverImage - if empty, backend will use default
      updatedPayload.coverImage = coverImage;

      await API.put(`/blogs/${id}`, updatedPayload);
      navigate(`/blogs/${id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to update article. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 py-16 animate-pulse">
        <div className="h-6 bg-slate-200 rounded w-1/4 mb-6"></div>
        <div className="h-10 bg-slate-200 rounded w-2/3 mb-10"></div>
        <div className="space-y-6">
          <div className="h-12 bg-slate-200 rounded w-full"></div>
          <div className="h-12 bg-slate-200 rounded w-full"></div>
          <div className="h-48 bg-slate-200 rounded w-full"></div>
        </div>
      </div>
    );
  }

  // If unauthorized or not found
  if (error && !title) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center py-16 px-4">
        <div className="bg-red-50 border border-red-100 rounded-2xl p-6 text-center max-w-md shadow-sm">
          <h2 className="text-xl font-bold text-red-800 mb-2">Unauthorized Action</h2>
          <p className="text-red-700 text-sm mb-6">{error}</p>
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

  return (
    <div className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 py-10">
      
      {/* Back button */}
      <Link
        to={`/blogs/${id}`}
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 mb-8 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to Article
      </Link>

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <Edit3 className="text-brand-600" size={28} />
          Edit Article
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Modify your article titles, tags, content body, or hero images.
        </p>
      </div>

      {/* Error state */}
      {error && (
        <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 flex items-center gap-3">
          <AlertCircle size={20} className="flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Editor Form Card */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-6">
        
        {/* Title input */}
        <div className="space-y-1.5">
          <label htmlFor="title" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Article Title *
          </label>
          <input
            id="title"
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all font-semibold text-slate-800"
          />
        </div>

        {/* Category & Cover URL Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Category Selector */}
          <div className="space-y-1.5">
            <label htmlFor="category" className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
              <Tag size={13} />
              Category *
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all text-slate-700 bg-white cursor-pointer"
            >
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Cover Image URL */}
          <div className="space-y-1.5">
            <label htmlFor="coverImage" className="text-xs font-bold text-slate-600 uppercase tracking-wider flex items-center gap-1">
              <Image size={13} />
              Cover Image URL
            </label>
            <input
              id="coverImage"
              type="url"
              placeholder="https://images.unsplash.com/..."
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all placeholder:text-slate-400"
            />
          </div>
        </div>

        {/* Article Content */}
        <div className="space-y-1.5">
          <label htmlFor="content" className="text-xs font-bold text-slate-600 uppercase tracking-wider">
            Article Content *
          </label>
          <textarea
            id="content"
            required
            rows={12}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all leading-relaxed resize-y"
          ></textarea>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
          <Link
            to={`/blogs/${id}`}
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 transition-all duration-200"
          >
            {loading ? 'Saving Changes...' : 'Save Changes'}
            <Save size={15} />
          </button>
        </div>
      </form>
    </div>
  );
}
