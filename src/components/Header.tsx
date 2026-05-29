/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { PenTool, BookOpen, Layers } from 'lucide-react';

interface HeaderProps {
  activeTab: 'articles' | 'write';
  setActiveTab: (tab: 'articles' | 'write') => void;
  postCount: number;
}

export default function Header({ activeTab, setActiveTab, postCount }: HeaderProps) {
  return (
    <header className="border-b border-slate-100 bg-white/90 backdrop-blur-md sticky top-0 z-40 h-20 flex items-center">
      <div className="max-w-4xl w-full mx-auto px-6 flex items-center justify-between">
        {/* Logo and Tagline */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('articles')}
            className="flex items-center gap-2.5 cursor-pointer focus:outline-hidden group text-left"
          >
            <div className="w-6 h-6 bg-slate-950 rounded-xs transition-transform duration-300 group-hover:rotate-45" />
            <h1 className="font-sans text-xl font-bold tracking-tighter text-slate-950">
              KINDRED
            </h1>
          </button>
          <span className="hidden sm:inline text-slate-200 font-light font-sans">|</span>
          <p className="hidden sm:inline font-mono text-[9px] text-slate-400 uppercase tracking-[0.15em] mt-0.5">
            The Logbook
          </p>
        </div>

        {/* Global Navigation - Minimalist Clean Style */}
        <div className="flex items-center gap-8">
          {/* Articles Navigation */}
          <button
            onClick={() => setActiveTab('articles')}
            className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] pb-1 cursor-pointer transition-all border-b-2 ${
              activeTab === 'articles'
                ? 'text-slate-950 border-slate-950'
                : 'text-slate-400 border-transparent hover:text-slate-950'
            }`}
          >
            Journal ({postCount})
          </button>

          {/* Write Navigation */}
          <button
            onClick={() => setActiveTab('write')}
            className={`font-mono text-[10px] font-bold uppercase tracking-[0.2em] pb-1 cursor-pointer transition-all border-b-2 ${
              activeTab === 'write'
                ? 'text-slate-950 border-slate-950'
                : 'text-slate-400 border-transparent hover:text-slate-955'
            }`}
          >
            Compose
          </button>
        </div>
      </div>
    </header>
  );
}
