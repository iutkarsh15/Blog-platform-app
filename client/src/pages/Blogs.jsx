import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import BlogCard from '../components/blogs/BlogCard';
import { Search, SlidersHorizontal, BookOpen, AlertCircle } from 'lucide-react';

const CATEGORIES = ['All', 'Technology', 'Lifestyle', 'Travel', 'Business', 'Food', 'Health'];

export default function Blogs() {
  const { user } = useContext(AuthContext);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Use React Router SearchParams to manage filters dynamically in the URL
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryQuery = searchParams.get('category') || 'All';
  const searchQuery = searchParams.get('search') || '';

  const [category, setCategory] = useState(categoryQuery);
  const [searchTerm, setSearchTerm] = useState(searchQuery);

  // Sync state if URL changes directly
  useEffect(() => {
    setCategory(categoryQuery);
    setSearchTerm(searchQuery);
  }, [categoryQuery, searchQuery]);

  // Fetch blogs based on filters
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      setError('');
      try {
        let url = '/blogs';
        const params = [];
        
        if (category && category !== 'All') {
          params.push(`category=${encodeURIComponent(category)}`);
        }
        if (searchTerm) {
          params.push(`search=${encodeURIComponent(searchTerm)}`);
        }
        
        if (params.length > 0) {
          url += `?${params.join('&')}`;
        }

        const { data } = await API.get(url);
        setBlogs(data);
      } catch (err) {
        console.error(err);
        setError('Failed to fetch blogs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [category, searchTerm]);

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchTerm(val);
    
    // Update Search Params
    const newParams = {};
    if (category && category !== 'All') newParams.category = category;
    if (val) newParams.search = val;
    setSearchParams(newParams);
  };

  const handleCategorySelect = (cat) => {
    setCategory(cat);
    
    // Update Search Params
    const newParams = {};
    if (cat && cat !== 'All') newParams.category = cat;
    if (searchTerm) newParams.search = searchTerm;
    setSearchParams(newParams);
  };

  const handleDeleteBlog = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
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
      <div className="mb-10 text-center sm:text-left">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          Explore Articles
        </h1>
        <p className="text-slate-500 text-base max-w-2xl">
          Discover a wide range of stories, developer tutorials, lifestyle blogs, and insightful guides from our creative community.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm mb-8 space-y-5">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          
          {/* Search Box */}
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search by title or content..."
              value={searchTerm}
              onChange={handleSearchChange}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 text-sm transition-all placeholder:text-slate-400"
            />
          </div>

          {/* Filtering info */}
          <div className="flex items-center gap-2 text-xs font-medium text-slate-400 self-end md:self-auto">
            <SlidersHorizontal size={14} />
            <span>Showing {blogs.length} articles</span>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 -mx-2 px-2 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all whitespace-nowrap ${
                category === cat
                  ? 'bg-brand-600 text-white shadow-sm shadow-brand-100'
                  : 'bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Error State */}
      {error && (
        <div className="max-w-md mx-auto p-4 rounded-xl bg-red-50 border border-red-100 text-red-700 flex items-center gap-3 mb-8">
          <AlertCircle size={20} className="flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}

      {/* Grid Content */}
      {loading ? (
        /* Skeletons */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((n) => (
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
          <div className="inline-flex p-4 rounded-full bg-slate-50 text-slate-400 mb-4">
            <BookOpen size={30} />
          </div>
          <h3 className="text-lg font-bold text-slate-900 mb-1">No articles found</h3>
          <p className="text-slate-500 text-sm max-w-xs mx-auto mb-2">
            We couldn't find any blogs matching your search filters.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategory('All');
              setSearchParams({});
            }}
            className="text-brand-600 font-semibold text-sm hover:underline"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
