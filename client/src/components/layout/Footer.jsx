import React from 'react';
import { FileText, Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          {/* Logo & Text */}
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 text-white p-1.5 rounded-lg">
              <FileText size={16} />
            </div>
            <span className="text-lg font-bold text-slate-800 tracking-tight">
              DevWrite
            </span>
            <span className="text-sm text-slate-400">| Share your story</span>
          </div>

          {/* Socials / Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/iutkarsh15"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-slate-700 transition-colors duration-200"
              title="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/uttkarsh-chandra-40164132a"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-brand-600 transition-colors duration-200"
              title="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
          </div>
        </div>

        {/* Bottom divider and credit info */}
        <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-400">
            &copy; {new Date().getFullYear()} DevWrite. All rights reserved.
          </p>
          <p className="text-xs text-slate-400">
            Created by <span className="font-semibold text-slate-600">Utkarsh Chandra</span> for Internship Task
          </p>
        </div>
      </div>
    </footer>
  );
}
