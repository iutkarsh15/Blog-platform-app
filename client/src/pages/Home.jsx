import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import API from '../services/api';
import BlogCard from '../components/blogs/BlogCard';
import { ArrowRight, BookOpen, PenTool, Sparkles } from 'lucide-react';

const CATEGORIES = [
  { name: 'Technology', desc: 'Code, AI, gadgets & tech trends', color: 'from-blue-500 to-indigo-600' },
  { name: 'Lifestyle', desc: 'Wellness, mindset, and daily logs', color: 'from-pink-500 to-rose-600' },
  { name: 'Travel', desc: 'Wanderlust, guides & destination blogs', color: 'from-amber-500 to-orange-600' },
  { name: 'Business', desc: 'Finance, startups & economy insights', color: 'from-emerald-500 to-teal-600' },
  { name: 'Food', desc: 'Recipes, gourmet guides & culinary arts', color: 'from-red-500 to-pink-600' },
  { name: 'Health', desc: 'Fitness, nutrition & healthcare tips', color: 'from-teal-500 to-cyan-600' }
];

export default function Home() {
  const { user } = useContext(AuthContext);
  const [recentBlogs, setRecentBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchRecentBlogs = async () => {
      try {
        const { data } = await API.get('/blogs');
        // Get the latest 3 blogs
        setRecentBlogs(data.slice(0, 3));
      } catch (err) {
        console.error('Error fetching blogs:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentBlogs();
  }, []);

  const handleDeleteBlog = async (id) => {
    if (window.confirm('Are you sure you want to delete this blog post?')) {
      try {
        await API.delete(`/blogs/${id}`);
        setRecentBlogs(recentBlogs.filter((blog) => blog._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Failed to delete blog');
      }
    }
  };

  return (
    <div className="flex-grow pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-900 via-slate-900 to-slate-950 text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        {/* Decorative background glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700/50 text-brand-400 text-xs font-semibold uppercase tracking-wider mb-6 animate-pulse-subtle">
            <Sparkles size={12} />
            Publish Your Passion, Your Way
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 leading-[1.15]">
            Where Great Ideas Find{' '}
            <span className="bg-gradient-to-r from-brand-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">
              Their Audience
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto mb-10 leading-relaxed font-light">
            DevWrite is a clean, collaborative space for developers, creators, and professionals to share stories, write tutorials, and expand their creative horizons.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/blogs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-900/20 hover:shadow-brand-500/20 transition-all duration-300 hover:-translate-y-0.5"
            >
              <BookOpen size={18} />
              Read Articles
            </Link>
            <Link
              to={user ? '/create-blog' : '/register'}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-base font-semibold bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-all duration-300 hover:-translate-y-0.5"
            >
              <PenTool size={18} />
              Write a Story
            </Link>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        {/* Categories Section */}
        <section className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Explore by Category</h2>
            <p className="text-slate-500">Dive into the topics you care about. Filter articles instantly.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((cat) => (
              <div
                key={cat.name}
                onClick={() => navigate(`/blogs?category=${cat.name}`)}
                className="group relative rounded-2xl bg-white border border-slate-100 p-6 shadow-sm hover:shadow-md cursor-pointer transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-2 h-full bg-gradient-to-b ${cat.color}`}></div>
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-brand-600 transition-colors mb-2">
                  {cat.name}
                </h3>
                <p className="text-sm text-slate-500 leading-relaxed">{cat.desc}</p>
                <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Browse category <ArrowRight size={12} />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Featured/Recent Blogs Section */}
        <section>
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-2">Recent Stories</h2>
              <p className="text-slate-500">Check out the latest thoughts and guides from our writers.</p>
            </div>
            <Link
              to="/blogs"
              className="hidden sm:inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              View all blogs <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            /* Loading State Skeleton */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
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
          ) : recentBlogs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {recentBlogs.map((blog) => (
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
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-2xl mx-auto">
              <div className="inline-flex p-4 rounded-full bg-brand-50 text-brand-600 mb-4">
                <BookOpen size={32} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">No blogs created yet</h3>
              <p className="text-slate-500 mb-6 max-w-sm mx-auto">
                Be the first contributor on DevWrite and share your expertise with our readers!
              </p>
              <Link
                to={user ? '/create-blog' : '/login'}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-600 hover:bg-brand-700 transition-all duration-200"
              >
                Create a Blog Post
              </Link>
            </div>
          )}

          <div className="mt-8 text-center sm:hidden">
            <Link
              to="/blogs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
            >
              View all blogs <ArrowRight size={16} />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
