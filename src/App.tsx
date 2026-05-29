/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SAMPLE_POSTS } from './data';
import { Post, Comment } from './types';
import Header from './components/Header';
import PostList from './components/PostList';
import PostView from './components/PostView';
import WritePost from './components/WritePost';
import { motion, AnimatePresence } from 'motion/react';
import { Heart, Activity, Settings, RefreshCw, Feather } from 'lucide-react';

const STORAGE_KEY = 'logbook_blog_posts_store_v1';

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTab, setActiveTab] = useState<'articles' | 'write'>('articles');
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  // Initialize and load persistent blog posts
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Post[];
        // Filter out any invalid items
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPosts(parsed);
          return;
        }
      } catch (e) {
        console.error('Failed to parse blog posts from localStorage', e);
      }
    }
    // If empty or crashed, load defaults
    setPosts(SAMPLE_POSTS);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_POSTS));
  }, []);

  // Save updates to localStorage on change
  const savePosts = (updatedPosts: Post[]) => {
    setPosts(updatedPosts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedPosts));
  };

  // Select particular article
  const handleSelectPost = (id: string) => {
    setSelectedPostId(id);
    setActiveTab('articles');
  };

  // Back to full Articles list
  const handleBackToFeed = () => {
    setSelectedPostId(null);
  };

  // Increment Post Like count
  const handleLikePost = (id: string) => {
    const updated = posts.map(post => {
      if (post.id === id) {
        return { ...post, likes: post.likes + 1 };
      }
      return post;
    });
    savePosts(updated);
  };

  // Add Comment interaction
  const handleAddComment = (postId: string, rawComment: Omit<Comment, 'id' | 'date'>) => {
    const newComment: Comment = {
      ...rawComment,
      id: `comment_${Date.now()}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
      })
    };

    const updated = posts.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          comments: [newComment, ...p.comments]
        };
      }
      return p;
    });
    savePosts(updated);
  };

  // Create & Publish new Post user draft
  const handlePublishPost = (newPostData: Omit<Post, 'id' | 'date' | 'readTime' | 'likes' | 'comments'>) => {
    // Math calculating estimated reading time
    const words = newPostData.content.trim().split(/\s+/).length;
    const minutes = Math.max(1, Math.ceil(words / 180));
    const calculatedReadTime = `${minutes} min read`;

    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const newPost: Post = {
      ...newPostData,
      id: `custom_${Date.now()}`,
      date: formattedDate,
      readTime: calculatedReadTime,
      likes: 0,
      comments: [],
      isCustom: true
    };

    const updated = [newPost, ...posts];
    savePosts(updated);
    
    // Smoothly redirect them to read their brand new post directly
    setSelectedPostId(newPost.id);
    setActiveTab('articles');
  };

  // Delete Custom Post user draft
  const handleDeletePost = (id: string) => {
    const updated = posts.filter(p => p.id !== id);
    savePosts(updated);
    if (selectedPostId === id) {
      setSelectedPostId(null);
    }
  };

  // Reset to original factory sample articles
  const handleResetDefaults = () => {
    if (confirm('Reset default sample articles? This will erase all of your custom drafts.')) {
      setPosts(SAMPLE_POSTS);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_POSTS));
      setSelectedPostId(null);
      setActiveTab('articles');
    }
  };

  // Find Currently Active Post
  const currentPost = posts.find(p => p.id === selectedPostId);

  return (
    <div className="min-h-screen bg-stone-100 flex flex-col font-sans selection:bg-amber-100 selection:text-amber-900 border-t-4 border-amber-800">
      
      {/* Global Navigation Header */}
      <Header 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'write') {
            setSelectedPostId(null); // Clear active item when composing
          }
        }} 
        postCount={posts.length} 
      />

      {/* Main Workspace Body Wrapper */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-6 py-10 transition-all duration-300">
        
        {activeTab === 'write' ? (
          <WritePost 
            onPublish={handlePublishPost} 
            onCancel={() => setActiveTab('articles')} 
          />
        ) : (
          <AnimatePresence mode="wait">
            {selectedPostId && currentPost ? (
              <motion.div
                key="reader"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.25 }}
              >
                <PostView 
                  post={currentPost}
                  onBack={handleBackToFeed}
                  onLike={handleLikePost}
                  onAddComment={handleAddComment}
                />
              </motion.div>
            ) : (
              <motion.div
                key="feed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="space-y-6"
              >
                {/* Intro Hero greeting banner */}
                <div className="bg-stone-50 border border-stone-200/80 rounded-xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h2 className="font-serif text-lg font-bold text-stone-900">Welcome to your personal writing space</h2>
                    <p className="text-xs text-stone-500 leading-relaxed max-w-lg font-sans">
                      Enjoy tranquil typography, search tags, read carefully, or click <strong className="text-amber-800 font-bold font-mono">Compose</strong> up top to compile and publish your own drafts locally.
                    </p>
                  </div>
                  <div className="flex items-center gap-3 self-start md:self-auto shrink-0 pb-1.5 md:pb-0">
                    <button
                      onClick={handleResetDefaults}
                      title="Reset standard articles"
                      className="p-2 border border-stone-200 hover:border-stone-400 rounded-lg hover:bg-stone-50 text-stone-400 hover:text-stone-700 cursor-pointer transition-all flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider font-bold"
                    >
                      <RefreshCw className="w-3 h-3" /> Reset sample posts
                    </button>
                  </div>
                </div>

                {/* Posts List components */}
                <PostList 
                  posts={posts}
                  onSelectPost={handleSelectPost}
                  onDeletePost={handleDeletePost}
                />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      {/* Styled Footer */}
      <footer className="bg-stone-900 text-stone-400 py-12 border-t border-stone-850">
        <div className="max-w-4xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="space-y-1 my-1">
            <div className="font-serif text-lg font-bold text-stone-100 flex items-center justify-center md:justify-start gap-1">
              <span>The Logbook</span>
              <span className="text-amber-500 font-sans">.</span>
            </div>
            <p className="font-mono text-[9px] uppercase tracking-widest text-stone-500">
              A minimalist template built for writers & artists
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-1.5">
            <span className="font-mono text-[9px] text-stone-500 tracking-wider">
              PERSISTING IN LOCAL STORAGE • {posts.length} ACTIVE PUBLISHED POSTS
            </span>
            <span className="font-sans text-[11px] text-stone-400 flex items-center justify-center md:justify-end gap-1 font-medium">
              <Feather className="w-3.5 h-3.5 text-amber-500" /> Inspired by typography and literary craftsmanship
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
