/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { ArrowLeft, MessageSquare, Heart, Share2, Clipboard, Check, Calendar, Clock, Smile } from 'lucide-react';
import { motion } from 'motion/react';
import { Post, Comment } from '../types';

interface PostViewProps {
  post: Post;
  onBack: () => void;
  onLike: (id: string) => void;
  onAddComment: (id: string, comment: Omit<Comment, 'id' | 'date'>) => void;
}

export default function PostView({ post, onBack, onLike, onAddComment }: PostViewProps) {
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const topRef = useRef<HTMLDivElement>(null);

  // Scroll Progress Estimator
  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = (window.scrollY / totalHeight) * 100;
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Jump to top on mount
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: 'instant' });
  }, [post.id]);

  const handleLike = () => {
    if (!hasLiked) {
      onLike(post.id);
      setHasLiked(true);
    }
  };

  const handleShare = () => {
    const shareUrl = `${window.location.origin}/#post=${post.id}`;
    navigator.clipboard.writeText(shareUrl).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    });
  };

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim() || !commentText.trim()) return;

    // Use placeholder avatar seeds based on commentName length
    const avatarSeed = commentName.replace(/\s+/g, '').toLowerCase();
    const avatar = `https://picsum.photos/seed/${avatarSeed || 'commenter'}/150/150`;

    onAddComment(post.id, {
      authorName: commentName,
      authorAvatar: avatar,
      content: commentText,
    });

    setCommentText('');
    setCommentName('');
  };

  // Beautiful Custom Paragraph/Markdown renderer
  const renderContent = (contentString: string) => {
    const blocks = contentString.split('\n\n');
    let paragraphCount = 0;

    return blocks.map((block, index) => {
      const trimmed = block.trim();
      if (!trimmed) return null;

      // H2 Headings
      if (trimmed.startsWith('## ')) {
        return (
          <h2 key={index} className="font-serif text-2xl font-bold text-slate-950 mt-8 mb-4 tracking-tight border-b border-slate-100 pb-2">
            {trimmed.replace('## ', '')}
          </h2>
        );
      }

      // H3 Headings
      if (trimmed.startsWith('### ')) {
        return (
          <h3 key={index} className="font-serif text-xl font-medium text-slate-900 mt-6 mb-3 tracking-tight">
            {trimmed.replace('### ', '')}
          </h3>
        );
      }

      // Blockquote
      if (trimmed.startsWith('>')) {
        const quoteText = trimmed.replace(/^>\s*/, '').replace(/"/g, '');
        return (
          <blockquote key={index} className="border-l-2 border-slate-950 pl-6 my-6 italic text-slate-850 font-serif text-lg leading-relaxed bg-slate-50 py-3 pr-4 rounded-xs">
            &ldquo;{quoteText}&rdquo;
          </blockquote>
        );
      }

      // Bullets list
      if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const items = trimmed.split(/\n[\*\-]\s/);
        return (
          <ul key={index} className="list-disc pl-5 my-4 space-y-2 text-slate-750 font-sans text-sm md:text-base leading-relaxed">
            {items.map((item, i) => (
              <li key={i}>{item.replace(/^[\*\-]\s/, '')}</li>
            ))}
          </ul>
        );
      }

      // Code Block / CSS guide
      if (trimmed.startsWith('```')) {
        const lines = trimmed.split('\n');
        const codeLines = lines.slice(1, lines.length - 1).join('\n');
        return (
          <pre key={index} className="bg-slate-950 text-slate-100 rounded-xs p-4 font-mono text-[11px] leading-relaxed my-6 overflow-x-auto border border-slate-900 shadow-inner">
            <code>{codeLines}</code>
          </pre>
        );
      }

      // Standard paragraphs with first-paragraph DropCap styling
      paragraphCount++;
      if (paragraphCount === 1) {
        const firstChar = trimmed.charAt(0);
        const restOfText = trimmed.slice(1);
        
        return (
          <p key={index} className="text-slate-850 text-sm md:text-base leading-relaxed font-sans first-letter:float-left first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-slate-950 first-letter:mr-3 first-letter:mt-1 font-normal first-letter:line-height-none mb-4">
            <span className="font-bold text-slate-950 uppercase text-md">{firstChar}</span>{restOfText}
          </p>
        );
      }

      return (
        <p key={index} className="text-slate-850 text-sm md:text-base leading-relaxed font-sans mb-4">
          {trimmed}
        </p>
      );
    });
  };

  return (
    <div ref={topRef} className="max-w-3xl mx-auto space-y-8 animate-fade-in">
      {/* Scroll Indicator */}
      <div className="fixed top-0 left-0 w-full h-1 bg-slate-100 z-50 pointer-events-none">
        <div 
          className="h-full bg-slate-950 transition-all duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Floating Action / Back Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em] text-slate-500 hover:text-slate-950 font-bold bg-white border border-slate-200 hover:border-slate-950 rounded-xs py-1.5 px-3.5 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Articles
        </button>

        <div className="flex items-center gap-3">
          <span className="font-mono text-[10px] text-slate-500 uppercase tracking-widest bg-slate-50 border border-slate-100 rounded-xs py-1 px-3">
            {post.category}
          </span>
        </div>
      </div>

      {/* Article Typography Header info */}
      <div className="space-y-4">
        <h1 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-slate-950 tracking-tight leading-tight">
          {post.title}
        </h1>

        <p className="text-slate-550 font-sans text-md md:text-lg italic leading-relaxed font-normal border-l-2 border-slate-300 pl-4 py-1">
          {post.summary}
        </p>

        {/* Article Meta Data summary */}
        <div className="flex flex-wrap items-center gap-4 py-4 border-y border-slate-100 font-mono text-[10px] text-slate-400 uppercase tracking-[0.1em]">
          <div className="flex items-center gap-2">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              referrerPolicy="no-referrer"
              className="w-8 h-8 rounded-full border border-slate-200 object-cover"
            />
            <span className="font-sans font-medium text-slate-800 text-xs normal-case tracking-normal">{post.author.name}</span>
          </div>
          <span className="text-slate-200">|</span>
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{post.date}</span>
          </div>
          <span className="text-slate-200">|</span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>{post.readTime}</span>
          </div>
          <span className="hidden sm:inline text-slate-200">|</span>
          <div className="hidden sm:flex flex-wrap gap-1 font-mono text-[9px] uppercase tracking-widest">
            {post.tags?.map(t => (
              <span key={t} className="text-slate-400">#{t}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Styled Article Cover Image */}
      <div className="w-full aspect-video md:aspect-[2.1] overflow-hidden bg-slate-50 rounded-xs border border-slate-100 relative shadow-xs">
        <img
          src={post.coverImage}
          alt={post.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Core Article Body Content */}
      <div className="prose prose-slate max-w-none pt-4">
        {renderContent(post.content)}
      </div>

      {/* Like and quick Share Banner */}
      <div className="bg-white border border-slate-200 rounded-xs p-6 flex flex-col sm:flex-row items-center justify-between gap-4 mt-12">
        <div className="flex items-center gap-3">
          <button
            onClick={handleLike}
            disabled={hasLiked}
            className={`flex items-center gap-2.5 px-5 py-2.5 rounded-xs font-mono text-[10px] uppercase tracking-wider font-bold shadow-xs transition-all cursor-pointer ${
              hasLiked
                ? 'bg-rose-50 text-rose-700 border border-rose-250'
                : 'bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-950 border border-slate-200'
            }`}
          >
            <Heart className={`w-4 h-4 transition-transform ${hasLiked ? 'fill-rose-500 text-rose-605 scale-110' : ''}`} />
            <span>{hasLiked ? 'Saved' : 'Like Article'} ({post.likes})</span>
          </button>
          
          {hasLiked && (
            <span className="text-xs text-rose-600 font-medium italic animate-fade-in flex items-center gap-1 font-sans">
              <Smile className="w-4 h-4" /> Thank you for reading!
            </span>
          )}
        </div>

        {/* Share Button copy link */}
        <button
          onClick={handleShare}
          className="flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-705 font-mono text-[10px] uppercase tracking-wider rounded-xs border border-slate-200 transition-colors cursor-pointer"
        >
          {copiedLink ? (
            <>
              <Check className="w-4 h-4 text-emerald-600" />
              <span className="text-emerald-700">Link Copied!</span>
            </>
          ) : (
            <>
              <Clipboard className="w-4 h-4" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>

      {/* Elegant Author Bio Summary Card */}
      <div className="flex items-start gap-4 border-t border-slate-100 pt-8 mt-12 bg-slate-50/50 p-6 rounded-xs border border-slate-150">
        <img
          src={post.author.avatar}
          alt={post.author.name}
          referrerPolicy="no-referrer"
          className="w-12 h-12 rounded-full border border-slate-200 object-cover shrink-0"
        />
        <div className="space-y-1">
          <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">About the Author</span>
          <h4 className="font-serif text-md font-bold text-slate-950">{post.author.name}</h4>
          <p className="text-slate-600 text-xs font-sans leading-relaxed">{post.author.bio}</p>
        </div>
      </div>

      {/* Discussion Area (Comments) */}
      <div className="border-t border-slate-100 pt-8 space-y-6">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-5 h-5 text-slate-800" />
          <h3 className="font-serif text-xl font-bold text-slate-950">
            Discussion ({post.comments.length})
          </h3>
        </div>

        {/* Add comment Form selection */}
        <form onSubmit={handleCommentSubmit} className="bg-slate-50 border border-slate-200 rounded-xs p-6 space-y-4">
          <span className="font-mono text-[10px] text-slate-450 uppercase tracking-widest block">Add your thought</span>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                required
                value={commentName}
                onChange={e => setCommentName(e.target.value)}
                className="w-full bg-white border border-slate-250/60 rounded-xs p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-slate-950 focus:border-slate-950 font-sans"
              />
            </div>
          </div>

          <div>
            <textarea
              placeholder="What are your thoughts on this topic?"
              required
              rows={3}
              value={commentText}
              onChange={e => setCommentText(e.target.value)}
              className="w-full bg-white border border-slate-250/60 rounded-xs p-3 text-xs text-slate-800 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-slate-950 focus:border-slate-950 font-sans"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-5 py-2.5 hover:bg-slate-900 bg-slate-950 text-white rounded-xs font-mono text-[10px] uppercase tracking-[0.18em] font-bold transition-all cursor-pointer"
            >
              Post thought
            </button>
          </div>
        </form>

        {/* Existing Comments listing */}
        <div className="space-y-4">
          {post.comments.length === 0 ? (
            <p className="text-slate-400 text-xs italic font-sans py-4 text-center">
              No thoughts shared yet. Be the first to start the conversation!
            </p>
          ) : (
            post.comments.map(comment => (
              <div 
                key={comment.id}
                className="flex items-start gap-4 bg-white p-5 border border-slate-100 rounded-xs hover:border-slate-200 transition-colors"
              >
                <img
                  src={comment.authorAvatar}
                  alt={comment.authorName}
                  referrerPolicy="no-referrer"
                  className="w-8 h-8 rounded-full border border-slate-200 object-cover shrink-0"
                />
                <div className="space-y-1 flex-1">
                  <div className="flex items-baseline justify-between font-sans">
                    <h5 className="text-xs font-semibold text-slate-800">{comment.authorName}</h5>
                    <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">{comment.date}</span>
                  </div>
                  <p className="text-slate-650 text-xs font-sans leading-relaxed whitespace-pre-line">
                    {comment.content}
                  </p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
