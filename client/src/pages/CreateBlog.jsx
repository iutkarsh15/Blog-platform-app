import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import API from '../services/api';
import { PenTool, Image, Tag, ArrowLeft, Save, AlertCircle } from 'lucide-react';

const CATEGORIES = ['Technology', 'Lifestyle', 'Travel', 'Business', 'Food', 'Health'];

export default function CreateBlog() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [coverImage, setCoverImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !category) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const blogPayload = { title, content, category };
      if (coverImage.trim()) {
        blogPayload.coverImage = coverImage;
      }

      const { data } = await API.post('/blogs', blogPayload);
      navigate(`/blogs/${data._id}`);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Failed to publish blog post. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-grow max-w-3xl mx-auto w-full px-4 sm:px-6 py-10 animate-fadeIn">
      
      {/* Back button */}
      <Link
        to="/my-blogs"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 mb-8 transition-colors"
      >
        <ArrowLeft size={16} />
        Back to My Blogs
      </Link>

      {/* Page Title */}
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
          <PenTool className="text-brand-600" size={28} />
          Create New Article
        </h1>
        <p className="text-slate-500 text-sm mt-1">
          Craft a beautiful article and publish it to the world.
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
            placeholder="E.g., Getting Started with React Server Components"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all placeholder:text-slate-400 font-semibold"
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
              Cover Image URL (Optional)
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
            placeholder="Tell your story... Support clean line-break formats."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all placeholder:text-slate-400 leading-relaxed resize-y font-normal"
          ></textarea>
        </div>

        {/* Submit Actions */}
        <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-50">
          <Link
            to="/my-blogs"
            className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition"
          >
            Cancel
          </Link>
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-50 transition-all duration-200"
          >
            {loading ? 'Publishing...' : 'Publish Article'}
            <Save size={15} />
          </button>
        </div>
      </form>
    </div>
  );
}
