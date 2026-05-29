/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { Search, Tag, Calendar, Clock, Eye, Trash2, SlidersHorizontal, Grid, List } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Post } from '../types';

interface PostListProps {
  posts: Post[];
  onSelectPost: (id: string) => void;
  onDeletePost: (id: string) => void;
}

export default function PostList({ posts, onSelectPost, onDeletePost }: PostListProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Compute all unique categories
  const categories = useMemo(() => {
    const list = new Set<string>();
    posts.forEach(p => {
      if (p.category) list.add(p.category);
    });
    return ['All', ...Array.from(list)];
  }, [posts]);

  // Compute all unique tags
  const allTags = useMemo(() => {
    const tagsSet = new Set<string>();
    posts.forEach(p => {
      p.tags?.forEach(t => tagsSet.add(t));
    });
    return Array.from(tagsSet);
  }, [posts]);

  // Filter posts based on Category, Tag, and Search Query
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchCategory = selectedCategory === 'All' || post.category === selectedCategory;
      const matchTag = !selectedTag || post.tags?.includes(selectedTag);
      
      const textToSearch = `${post.title} ${post.summary} ${post.content} ${post.category} ${post.tags.join(' ')}`.toLowerCase();
      const matchSearch = searchQuery === '' || textToSearch.includes(searchQuery.toLowerCase());

      return matchCategory && matchTag && matchSearch;
    });
  }, [posts, selectedCategory, selectedTag, searchQuery]);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Search & Filtering Control Center */}
      <div className="bg-white border border-slate-200/80 rounded-xs p-6 shadow-xs">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          {/* Search bar */}
          <div className="relative w-full md:max-w-lg">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search posts, topics, tags..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-xs pl-10 pr-4 py-2 text-sm text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-slate-900 focus:border-slate-900 transition-all font-sans"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-600 focus:outline-hidden"
              >
                Clear
              </button>
            )}
          </div>

          {/* View Mode & Reset Controls */}
          <div className="flex items-center gap-4 self-end md:self-auto">
            <div className="flex bg-slate-100 p-0.5 rounded-xs border border-slate-200">
              <button
                onClick={() => setViewMode('grid')}
                title="Grid layout"
                className={`p-1.5 rounded-xs cursor-pointer transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                title="Minimalist list layout"
                className={`p-1.5 rounded-xs cursor-pointer transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white text-slate-950 shadow-xs'
                    : 'text-slate-400 hover:text-slate-800'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>

            {(selectedCategory !== 'All' || selectedTag || searchQuery) && (
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedTag(null);
                  setSearchQuery('');
                }}
                className="font-mono text-[10px] text-slate-900 hover:text-slate-750 uppercase tracking-[0.1em] py-1.5 px-3 border border-slate-900 hover:bg-slate-50 rounded-xs cursor-pointer transition-colors"
              >
                Reset Filters
              </button>
            )}
          </div>
        </div>

        {/* Categories Pills */}
        <div className="mt-6 border-t border-slate-100 pt-5">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="font-mono text-[10px] text-slate-400 uppercase tracking-[0.2em] mr-2 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3 h-3 text-slate-400" /> Category:
            </span>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  setSelectedTag(null); // Clear tag selection when changing category
                }}
                className={`px-3 py-1 text-xs uppercase font-bold tracking-wider rounded-xs transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-slate-950 text-white'
                    : 'bg-transparent hover:bg-slate-50 text-slate-400 border border-transparent'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Popular Tags */}
        <div className="mt-4">
          <div className="flex flex-wrap gap-2 items-center">
            <span className="font-mono text-[10px] text-slate-400 uppercase tracking-[0.2em] mr-2 flex items-center gap-1.5">
              <Tag className="w-3 h-3 text-slate-400" /> Tags:
            </span>
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                className={`px-2.5 py-1 text-[10px] uppercase font-mono transition-all cursor-pointer flex items-center gap-1 rounded-xs border ${
                  selectedTag === tag
                    ? 'bg-slate-950 text-white border-slate-950'
                    : 'bg-transparent text-slate-400 border-slate-100 hover:border-slate-300 hover:text-slate-950'
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Query Search Feed Info */}
      {(selectedCategory !== 'All' || selectedTag || searchQuery) && (
        <div className="font-mono text-[11px] text-slate-500 tracking-wide flex items-center justify-between">
          <div>
            Showing <span className="text-slate-950 font-bold">{filteredPosts.length}</span> results matching{' '}
            {selectedCategory !== 'All' && (
              <span>
                category <span className="text-slate-950 font-bold bg-slate-50 px-1.5 py-0.5 border border-slate-100 rounded-xs">{selectedCategory}</span>
              </span>
            )}
            {selectedTag && (
              <span>
                {selectedCategory !== 'All' ? ' and ' : ''}
                tag <span className="text-slate-950 font-bold bg-slate-50 px-1.5 py-0.5 border border-slate-100 rounded-xs">#{selectedTag}</span>
              </span>
            )}
            {searchQuery && (
              <span>
                {(selectedCategory !== 'All' || selectedTag) ? ' and ' : ''}
                query <span className="text-slate-950 font-bold bg-slate-50 px-1.5 py-0.5 border border-slate-100 rounded-xs">&ldquo;{searchQuery}&rdquo;</span>
              </span>
            )}
          </div>
        </div>
      )}

      {/* Main Articles List Rendering */}
      <AnimatePresence mode="popLayout">
        {filteredPosts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-16 border border-dashed border-slate-200 rounded-xs bg-slate-50/50"
          >
            <p className="font-serif text-lg text-slate-600 italic">No articles found matching your filters.</p>
            <button
              onClick={() => {
                setSelectedCategory('All');
                setSelectedTag(null);
                setSearchQuery('');
              }}
              className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-950 hover:text-slate-700 font-bold border-b border-slate-950 pb-0.5 cursor-pointer bg-transparent"
            >
              Clear all filters
            </button>
          </motion.div>
        ) : viewMode === 'grid' ? (
          /* Grid View Layout (Bento Grid Vibe with standard proportions) */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.05, 0.2) }}
                className="group flex flex-col bg-white border border-slate-150 rounded-xs overflow-hidden hover:border-slate-350 transition-all duration-350"
              >
                {/* Photo Header */}
                <div 
                  className="aspect-video overflow-hidden bg-slate-100 relative cursor-pointer"
                  onClick={() => onSelectPost(post.id)}
                >
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500 ease-out"
                  />
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 bg-slate-950 text-white font-mono text-[9px] uppercase tracking-[0.2em] px-2.5 py-1 rounded-xs backdrop-blur-xs">
                    {post.category}
                  </span>
                </div>

                {/* Content Area */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    {/* Meta stats */}
                    <div className="flex items-center gap-3 font-mono text-[10px] text-slate-400 uppercase tracking-wider">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3" /> {post.date}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-slate-200" />
                      <span className="flex items-center gap-1">
                        <Clock className="w-3" /> {post.readTime}
                      </span>
                    </div>

                    {/* Title */}
                    <button
                      onClick={() => onSelectPost(post.id)}
                      className="text-left select-none cursor-pointer focus:outline-hidden"
                    >
                      <h3 className="font-serif text-xl font-bold text-slate-950 group-hover:text-slate-600 transition-colors duration-200 line-clamp-2 leading-snug">
                        {post.title}
                      </h3>
                    </button>

                    {/* Summary */}
                    <p className="text-slate-600 text-xs font-sans line-clamp-3 leading-relaxed font-normal">
                      {post.summary}
                    </p>
                  </div>

                  {/* Footer Author & Controls */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <img
                        src={post.author.avatar ?? 'https://picsum.photos/seed/default/100/100'}
                        alt={post.author.name}
                        referrerPolicy="no-referrer"
                        className="w-6 h-6 rounded-full object-cover border border-slate-200"
                      />
                      <span className="text-xs font-medium text-slate-700 font-sans">{post.author.name}</span>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {post.isCustom && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            if (confirm('Are you sure you want to delete this custom post?')) {
                              onDeletePost(post.id);
                            }
                          }}
                          className="p-1 px-2 text-slate-400 hover:text-red-700 rounded-sm hover:bg-red-50 cursor-pointer transition-colors"
                          title="Delete draft"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                      
                      <button
                        onClick={() => onSelectPost(post.id)}
                        className="font-mono text-[10px] text-slate-950 hover:text-slate-600 uppercase tracking-widest font-bold flex items-center gap-1 transition-all group-hover:translate-x-0.5 cursor-pointer"
                      >
                        Read <Eye className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          /* Editorial Minimal List View */
          <div className="space-y-1 divide-y divide-slate-100">
            {filteredPosts.map((post, idx) => (
              <motion.article
                key={post.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2, delay: Math.min(idx * 0.04, 0.15) }}
                className="py-6 flex flex-col md:flex-row items-baseline justify-between gap-4 group"
              >
                <div className="space-y-1.5 max-w-2xl">
                  {/* Category & Date */}
                  <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400 uppercase tracking-widest">
                    <span className="text-slate-950 font-bold uppercase tracking-[0.12em]">{post.category}</span>
                    <span>•</span>
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.readTime}</span>
                  </div>

                  {/* Title */}
                  <button
                    onClick={() => onSelectPost(post.id)}
                    className="text-left select-none cursor-pointer focus:outline-hidden block"
                  >
                    <h3 className="font-serif text-lg md:text-xl font-bold text-slate-950 group-hover:text-slate-600 transition-colors duration-200">
                      {post.title}
                    </h3>
                  </button>

                  {/* Summary */}
                  <p className="text-slate-600 text-xs font-sans line-clamp-2 leading-relaxed">
                    {post.summary}
                  </p>
                </div>

                <div className="flex items-center gap-3 self-end md:self-auto shrink-0">
                  <span className="text-xs font-sans text-slate-500 italic mr-2">{post.author.name}</span>
                  {post.isCustom && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (confirm('Are you sure you want to delete this custom post?')) {
                          onDeletePost(post.id);
                        }
                      }}
                      className="p-1.5 text-slate-400 hover:text-red-700 rounded-sm hover:bg-neutral-100/80 cursor-pointer"
                      title="Delete post"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <button
                    onClick={() => onSelectPost(post.id)}
                    className="font-mono text-[10px] border border-slate-200 group-hover:border-slate-950 rounded-xs px-3.5 py-1.5 text-slate-600 group-hover:text-slate-950 group-hover:bg-slate-50 uppercase tracking-widest cursor-pointer transition-colors"
                  >
                    View
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
