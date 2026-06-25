import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import BlogCard from '../components/blogs/BlogCard';
import { BookOpen, PlusCircle, AlertCircle, Sparkles } from 'lucide-react';

export default function MyBlogs() {
  const { user } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyBlogs = async () => {
      setLoading(true);
      setError('');
      try {
        const { data } = await API.get('/blogs/user/my-blogs');
        setBlogs(data);
      } catch (err) {
        console.error(err);
        setError(err.response?.data?.message || 'Failed to fetch your articles.');
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchMyBlogs();
    }
  }, [user]);

  const handleDeleteBlog = async (id) => {
    if (window.confirm('Are you sure you want to permanently delete this blog post?')) {
      try {
        await API.delete(`/blogs/${id}`);
        setBlogs(blogs.filter((blog) => blog._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete blog');
      }
    }
  };

  return (
    <div className="flex-grow max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10 border-b border-slate-100 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight flex items-center gap-2">
            <Sparkles className="text-brand-600" size={24} />
            My Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Manage your articles, read reviews, and write new tutorials.
          </p>
        </div>
        
        <Link
          to="/create-blog"
          className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-100 hover:shadow-brand-200 transition self-start sm:self-auto"
        >
          <PlusCircle size={16} />
          Create Article
        </Link>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="max-w-md mx-auto p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 flex items-center gap-3 mb-8">
          <AlertCircle size={20} className="flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Content Grid */}
      {loading ? (
        /* Skeletons */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-white rounded-2xl border border-slate-100 p-4 space-y-4 animate-pulse">
              <div className="aspect-video bg-slate-200 rounded-xl"></div>
              <div className="h-4 bg-slate-200 rounded w-1/3"></div>
              <div className="h-6 bg-slate-200 rounded w-3/4"></div>
              <div className="h-4 bg-slate-200 rounded w-full"></div>
              <div className="h-4 bg-slate-200 rounded w-5/6"></div>
            </div>
          ))}
        </div>
      ) : blogs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <BlogCard
              key={blog._id}
              blog={blog}
              currentUserId={user?._id}
              onDelete={handleDeleteBlog}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-20 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-md mx-auto">
          <div className="inline-flex p-4 rounded-full bg-brand-50 text-brand-600 mb-4">
            <BookOpen size={30} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">No articles written yet</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto mb-6">
            You haven't published any posts. Write your first developer article and share your expertise!
          </p>
          <Link
            to="/create-blog"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 shadow-md shadow-brand-100"
          >
            <PlusCircle size={16} />
            Write First Article
          </Link>
        </div>
      )}
    </div>
  );
}
