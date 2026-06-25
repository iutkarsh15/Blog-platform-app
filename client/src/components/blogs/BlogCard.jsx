import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, ArrowRight, Edit3, Trash2 } from 'lucide-react';

export default function BlogCard({ blog, currentUserId, onDelete }) {
  const isAuthor = currentUserId && blog.author && (blog.author._id === currentUserId || blog.author === currentUserId);
  const authorName = blog.author?.name || 'Anonymous';
  const dateFormatted = new Date(blog.createdAt).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });

  // Safe excerpt logic
  const contentExcerpt = blog.content
    ? blog.content.replace(/<[^>]*>/g, '').substring(0, 120) + (blog.content.length > 120 ? '...' : '')
    : '';

  return (
    <article className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Cover Image */}
      <div className="relative aspect-video overflow-hidden bg-slate-100">
        <img
          src={blog.coverImage}
          alt={blog.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=60';
          }}
        />
        {/* Category Badge */}
        <span className="absolute top-3 left-3 bg-brand-600/90 backdrop-blur-sm text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
          {blog.category}
        </span>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Date and Author */}
        <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
          <span className="flex items-center gap-1">
            <Calendar size={13} />
            {dateFormatted}
          </span>
          <span className="flex items-center gap-1 truncate max-w-[120px]">
            <User size={13} />
            {authorName}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 group-hover:text-brand-600 transition-colors duration-200 line-clamp-2 mb-2 leading-snug">
          <Link to={`/blogs/${blog._id}`}>{blog.title}</Link>
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-slate-500 line-clamp-3 mb-5 leading-relaxed flex-grow">
          {contentExcerpt}
        </p>

        {/* Action Row */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-50">
          <Link
            to={`/blogs/${blog._id}`}
            className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors duration-200 group/btn"
          >
            Read Article
            <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
          </Link>

          {/* Owner specific edit/delete buttons */}
          {isAuthor && (
            <div className="flex items-center gap-2">
              <Link
                to={`/edit-blog/${blog._id}`}
                className="p-1.5 rounded-lg text-slate-400 hover:text-brand-600 hover:bg-brand-50 transition-all duration-200"
                title="Edit Post"
              >
                <Edit3 size={15} />
              </Link>
              <button
                onClick={() => onDelete && onDelete(blog._id)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                title="Delete Post"
              >
                <Trash2 size={15} />
              </button>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
