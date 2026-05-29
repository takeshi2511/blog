/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { PenTool, Eye, Image as ImageIcon, Send, Sparkles } from 'lucide-react';
import { Post } from '../types';

interface WritePostProps {
  onPublish: (newPost: Omit<Post, 'id' | 'date' | 'readTime' | 'likes' | 'comments'>) => void;
  onCancel: () => void;
}

// Pre-defined elegant visual presets for cover photos
const COVER_PRESETS = [
  { id: 'minimal-slate', name: 'Minimal Slate', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=60' },
  { id: 'aesthetic-woods', name: 'Aesthetic Woods', url: 'https://images.unsplash.com/photo-1448375240586-882707db888b?w=800&auto=format&fit=crop&q=60' },
  { id: 'architecture-lines', name: 'Lines & Forms', url: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&auto=format&fit=crop&q=60' },
  { id: 'workspace-calm', name: 'Workspace Quiet', url: 'https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800&auto=format&fit=crop&q=60' },
  { id: 'abstract-gradient', name: 'Soft Gradient', url: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=800&auto=format&fit=crop&q=60' },
];

export default function WritePost({ onPublish, onCancel }: WritePostProps) {
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [category, setCategory] = useState('Design');
  const [customCategory, setCustomCategory] = useState('');
  const [tagsInput, setTagsInput] = useState('Minimalism, Writing');
  const [coverUrl, setCoverUrl] = useState(COVER_PRESETS[0].url);
  const [content, setContent] = useState('');
  
  // Author information
  const [authorName, setAuthorName] = useState('Anonymous Writer');
  const [authorBio, setAuthorBio] = useState('A thoughtful reader sharing fresh perspectives on modern life & code.');

  // Workspace modes: compose vs live preview
  const [mode, setMode] = useState<'edit' | 'preview'>('edit');

  const handlePresetSelect = (url: string) => {
    setCoverUrl(url);
  };

  const handlePublishSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const finalCategory = category === 'Custom' ? (customCategory.trim() || 'General') : category;
    
    // Clean and split tags
    const tags = tagsInput
      .split(',')
      .map(t => t.trim())
      .filter(t => t.length > 0);

    const authorAvatarSeed = authorName.replace(/\s+/g, '').toLowerCase();
    const finalAvatar = `https://picsum.photos/seed/${authorAvatarSeed || 'writer'}/150/150`;

    onPublish({
      title: title.trim(),
      summary: summary.trim() || 'A thoughtful new essay published on The Logbook.',
      content: content.trim(),
      category: finalCategory,
      tags: tags.length ? tags : ['General'],
      coverImage: coverUrl,
      author: {
        name: authorName.trim() || 'Anonymous Writer',
        avatar: finalAvatar,
        bio: authorBio.trim(),
      },
    });
  };

  // Basic custom renderer in the compose screen to show how paragraphs look
  const renderPreviewContent = (rawText: string) => {
    if (!rawText.trim()) {
      return <p className="italic text-stone-400">Write some paragraph copy to preview here...</p>;
    }

    const blocks = rawText.split('\n\n');
    let paragraphIndex = 0;

    return blocks.map((block, idx) => {
      const text = block.trim();
      if (!text) return null;

      if (text.startsWith('## ')) {
        return (
          <h2 key={idx} className="font-serif text-xl font-bold text-stone-900 mt-6 mb-3">
            {text.replace('## ', '')}
          </h2>
        );
      }
      if (text.startsWith('>')) {
        return (
          <blockquote key={idx} className="border-l-4 border-amber-600 pl-4 py-1 italic my-4 text-stone-600 font-serif">
            &ldquo;{text.replace(/^>\s*/, '')}&rdquo;
          </blockquote>
        );
      }
      if (text.startsWith('* ') || text.startsWith('- ')) {
        const bullets = text.split(/\n[\*\-]\s/);
        return (
          <ul key={idx} className="list-disc pl-5 my-3 space-y-1 text-stone-750 text-xs">
            {bullets.map((b, bIdx) => (
              <li key={bIdx}>{b.replace(/^[\*\-]\s/, '')}</li>
            ))}
          </ul>
        );
      }

      paragraphIndex++;
      if (paragraphIndex === 1) {
        return (
          <p key={idx} className="text-stone-750 text-sm leading-relaxed font-sans first-letter:text-3xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-2 text-stone-850">
            {text}
          </p>
        );
      }

      return (
        <p key={idx} className="text-stone-750 text-sm leading-relaxed font-sans mb-3 text-stone-800">
          {text}
        </p>
      );
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in pb-12">
      {/* Dynamic Tab headers to switch between edit / live preview */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h2 className="font-serif text-2xl font-bold text-slate-950 flex items-center gap-2">
            <PenTool className="w-5 h-5 text-slate-950" /> Design a Post
          </h2>
          <p className="text-slate-500 font-mono text-[10px] uppercase tracking-widest mt-1">
            Write beautiful prose, preview in real time, and persist it instantly
          </p>
        </div>

        <div className="flex bg-slate-100 p-0.5 rounded-xs border border-slate-200">
          <button
            type="button"
            onClick={() => setMode('edit')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
              mode === 'edit'
                ? 'bg-slate-950 text-white font-bold shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Compose
          </button>
          <button
            type="button"
            onClick={() => setMode('preview')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xs font-mono text-[10px] uppercase tracking-wider cursor-pointer transition-colors ${
              mode === 'preview'
                ? 'bg-slate-950 text-white font-bold shadow-xs'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Eye className="w-3 h-3" /> Live Preview
          </button>
        </div>
      </div>

      {mode === 'edit' ? (
        /* Edit Form mode layout */
        <form onSubmit={handlePublishSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Left side editor forms */}
            <div className="md:col-span-2 space-y-5">
              {/* Title Input */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[10px] text-slate-450 uppercase tracking-widest">
                  Post Title <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  placeholder="The Silent Craft of Digital Interface Design..."
                  required
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xs p-3 text-sm text-slate-950 font-serif font-bold placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-slate-950 focus:border-slate-950"
                />
              </div>

              {/* Summary brief */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[10px] text-slate-450 uppercase tracking-widest">
                  Brief Summary (Feeds tagline)
                </label>
                <textarea
                  placeholder="Enter a brief one-sentence hook that shows in search feeds..."
                  value={summary}
                  rows={2}
                  onChange={e => setSummary(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xs p-3 text-xs text-slate-700 placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-slate-900"
                />
              </div>

              {/* Core Content area */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block font-mono text-[10px] text-slate-450 uppercase tracking-widest">
                    Post Body Content <span className="text-rose-500">*</span>
                  </label>
                  <span className="font-mono text-[9px] text-slate-400 italic font-medium uppercase tracking-wider">
                    Use ## for headlines, &gt; for big callouts
                  </span>
                </div>
                <textarea
                  placeholder={`Write your beautiful ideas here...\n\n## Section One\n\nUse blank lines between paragraphs. Customize with elegant bullet marks:\n\n* First item of design checklist\n* Second item of technical flow\n\n> This represents a striking literary callout quote, styled in serene gold highlight.`}
                  required
                  rows={12}
                  value={content}
                  onChange={e => setContent(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xs p-3 text-xs text-slate-800 leading-relaxed font-sans placeholder-slate-400 focus:outline-hidden focus:ring-1 focus:ring-slate-950"
                />
              </div>
            </div>

            {/* Right side setting sidebar options */}
            <div className="space-y-5 bg-white border border-slate-200 rounded-xs p-6 shadow-xs h-fit self-start">
              {/* Category picker */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                  Category Type
                </label>
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xs p-2 text-xs text-slate-800 focus:outline-hidden cursor-pointer"
                >
                  <option value="Design">Design</option>
                  <option value="Web Dev">Web Dev</option>
                  <option value="Productivity">Productivity</option>
                  <option value="Typography">Typography</option>
                  <option value="Custom">Custom Category...</option>
                </select>
                
                {category === 'Custom' && (
                  <input
                    type="text"
                    required
                    placeholder="Enter custom category"
                    value={customCategory}
                    onChange={e => setCustomCategory(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xs p-2 text-xs text-slate-900 mt-1.5 focus:outline-hidden font-sans"
                  />
                )}
              </div>

              {/* Tag metadata input */}
              <div className="space-y-1.5">
                <label className="block font-mono text-[9px] text-slate-400 uppercase tracking-widest">
                  Tags (Comma separated)
                </label>
                <input
                  type="text"
                  placeholder="Design, Tech, Mindset"
                  value={tagsInput}
                  onChange={e => setTagsInput(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xs p-2 text-xs text-slate-800 focus:outline-hidden font-sans"
                />
              </div>

              {/* Author Meta Info */}
              <div className="space-y-4 border-t border-slate-100 pt-4">
                <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest block">Author Persona</span>
                
                <div className="space-y-1.5">
                  <input
                    type="text"
                    placeholder="Your Published Pen Name"
                    value={authorName}
                    onChange={e => setAuthorName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xs p-2 text-xs text-slate-800 focus:outline-hidden"
                  />
                </div>

                <div className="space-y-1.5">
                  <textarea
                    placeholder="Brief creative bio statement..."
                    value={authorBio}
                    rows={2}
                    onChange={e => setAuthorBio(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xs p-2 text-[11px] text-slate-600 placeholder-slate-400 focus:outline-hidden"
                  />
                </div>
              </div>

              {/* Cover Image preset Selector options */}
              <div className="space-y-3 border-t border-slate-100 pt-4">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="w-3.5 h-3.5 text-slate-500" />
                  <span className="font-mono text-[9px] text-slate-400 uppercase tracking-widest">Cover Photograph</span>
                </div>
                
                <div className="grid grid-cols-5 gap-1.5">
                  {COVER_PRESETS.map(preset => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handlePresetSelect(preset.url)}
                      title={preset.name}
                      className={`aspect-square rounded-xs overflow-hidden border cursor-pointer relative ${
                        coverUrl === preset.url ? 'border-slate-950 scale-102 ring-1 ring-slate-950' : 'border-slate-100 hover:border-slate-300'
                      }`}
                    >
                      <img 
                        src={preset.url} 
                        alt={preset.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                      />
                    </button>
                  ))}
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-400 font-mono">Or specify custom picture URL:</span>
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/your-image"
                    value={coverUrl}
                    onChange={e => setCoverUrl(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xs p-1.5 text-[10px] text-slate-705 focus:outline-hidden"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Form Action triggers */}
          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-6">
            <button
              type="button"
              onClick={onCancel}
              className="px-5 py-2.5 border border-slate-200 hover:border-slate-950 hover:bg-slate-50 text-slate-655 rounded-xs font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 bg-slate-950 hover:bg-slate-900 border border-slate-950 text-white font-mono text-xs uppercase tracking-wider font-bold rounded-xs transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" /> Publish Article
            </button>
          </div>
        </form>
      ) : (
        /* Preview mode layout */
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-[10px] text-slate-400 uppercase tracking-widest">
              <span className="text-slate-950 font-bold">{category === 'Custom' ? (customCategory || 'General') : category}</span>
              <span>•</span>
              <span>Just Now</span>
              <span>•</span>
              <span>~3 min read</span>
            </div>
            
            <h1 className="font-serif text-3xl font-bold text-slate-950 tracking-tight">
              {title || <span className="text-slate-200">Untitiled Article Headline</span>}
            </h1>

            {summary && (
              <p className="font-sans text-md italic text-slate-500 border-l-2 border-slate-300 pl-4 py-1 leading-relaxed">
                {summary}
              </p>
            )}

            <div className="flex items-center gap-2 font-mono text-xs text-slate-400 py-3 border-y border-slate-100 uppercase tracking-[0.1em]">
              <span className="font-sans font-medium text-slate-800 normal-case tracking-normal">By {authorName || 'Anonymous Writer'}</span>
              <span className="text-slate-200">|</span>
              <span>Mock Draft Mode Preview</span>
            </div>
          </div>

          {/* Banner Photo Preview */}
          <div className="w-full aspect-video md:aspect-[2.1] overflow-hidden bg-slate-50 rounded-xs border border-slate-150 relative shadow-xs">
            <img
              src={coverUrl}
              alt="Cover preview"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Prose body content */}
          <div className="prose prose-slate max-w-none border border-slate-250 rounded-xs p-6 bg-slate-50/20">
            {renderPreviewContent(content)}
          </div>

          {/* Foot reminder text */}
          <div className="flex justify-between items-center bg-slate-50 border border-slate-200 p-4 rounded-xs font-mono text-[10px] text-slate-500 tracking-wide">
            <span className="flex items-center gap-1.5"><Sparkles className="w-3.5 h-3.5 text-slate-950" /> Elements rendering look crisp and correct!</span>
            <button
              onClick={() => setMode('edit')}
              className="text-slate-950 hover:text-slate-600 uppercase tracking-[0.15em] font-bold font-mono bg-transparent border-0 cursor-pointer"
            >
              Return to edit
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
