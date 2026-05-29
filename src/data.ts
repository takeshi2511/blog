/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Post } from './types';

export const SAMPLE_POSTS: Post[] = [
  {
    id: 'art-of-slow-design',
    title: 'The Art of Slow Design: Crafting Digital Calm',
    summary: 'In an industry obsessed with dynamic speed and endless engagement loops, we explore why deliberate pacing and quiet design choices represent the ultimate luxury in modern user experiences.',
    category: 'Design',
    tags: ['UX Design', 'Minimalism', 'Mental Health'],
    date: 'May 28, 2026',
    readTime: '6 min read',
    coverImage: 'https://picsum.photos/seed/slowdesign/1200/630',
    likes: 42,
    author: {
      name: 'Evelyn Vane',
      avatar: 'https://picsum.photos/seed/evelyn/150/150',
      bio: 'Design strategist and researcher focusing on calm technology and humane digital systems.'
    },
    comments: [
      {
        id: 'c1',
        authorName: 'Marcus Cole',
        authorAvatar: 'https://picsum.photos/seed/marcus/150/150',
        content: 'This feels incredibly relevant. The constant flickers and animations on the modern web have become distracting. Designing for stillness is an underrated art.',
        date: 'May 28, 2026'
      },
      {
        id: 'c2',
        authorName: 'Sonia Lin',
        authorAvatar: 'https://picsum.photos/seed/sonia/150/150',
        content: 'Lovely article, Evelyn. I especially loved the concept of "delight in space". Leaving room to breathe makes all the difference!',
        date: 'May 29, 2026'
      }
    ],
    content: `## The Era of Over-Stimulation

Look around the digital products you use daily. Icons bounce. Banners slide. Feeds reload with a sensory-chime pull. We are surrounded by a symphony of micro-interactions designed to seize a single finite commodity: our attention. This is **High-Velocity Design**, and its sole purpose is to keep eyes locked on screens.

But what if the future of digital experience is quiet?

Slow design isn’t about being lazy; it’s about being deliberate. It’s an intentional architecture that respects an individual’s cognitive limits and invites them to engage carefully, rather than react impulsively.

---

## The Pillars of Quiet Interfaces

To build calm technology, we must embrace a set of aesthetic and functional guidelines that place tranquility above temporary metrics.

### 1. Embracing Negative Space
White space is not "empty" space. It is a structural design element that creates balance, focus, and visual breathing room. When we jam elements into every corner, we signal to the user's brain that everything is of equal importance—inducing subconscious panic.

> "True elegance lies in knowing what to leave out, rather than what to force in."

### 2. Gentle Motion
If an animation does not physically explain how a system works (like a drawer opening from where it stood), it should be reduced or omitted. Staccato flashes and unnecessary bouncing act as cognitive speed bumps. Smooth, natural ease-in-out curve transitions are the cornerstone of premium digital feel.

### 3. Deliberate Choice Over Automation
Instead of feed algorithms that serve endless recommendations, let users search, choose, and reach an endpoint. An application that has a clear finish line gives users a sense of satisfaction and completion, closing the active task loop.

---

## Crafting for the Human Speed

As product builders, our metrics have been skewed for a decade. We celebrate daily active minutes, click-through rates, and scroll depth.

It is time to measure **digital wellness**. 

Let us build interfaces where users get what they need immediately, feel a sense of clarity, and place their devices down with a lingering sense of peace.`
  },
  {
    id: 'typography-interface-design',
    title: 'The Typographic Voice: Pairing Serif and Mono',
    summary: 'Exploring the atmospheric chemistry of pairing classic serial editorial serifs with technical monospaced details. How typography creates immediate mood before a single word is read.',
    category: 'Typography',
    tags: ['Aesthetics', 'Web Dev', 'Typography'],
    date: 'May 20, 2026',
    readTime: '4 min read',
    coverImage: 'https://picsum.photos/seed/typography/1200/630',
    likes: 29,
    author: {
      name: 'Julian Vance',
      avatar: 'https://picsum.photos/seed/julian/150/150',
      bio: 'Typographer, frontend engineer, and collector of vintage type specimens.'
    },
    comments: [
      {
        id: 'c3',
        authorName: 'Clara Oswald',
        authorAvatar: 'https://picsum.photos/seed/clara/150/150',
        content: 'This style of pairing is exactly what I used for my portfolio. It balances creative human touch with technical rigor.',
        date: 'May 21, 2026'
      }
    ],
    content: `## The Hidden Atmosphere of Fonts

Before an observer reads a single syllable of your written copy, their visual cortex has already cataloged an aesthetic judgment. This is the **atmosphere of the form**. 

The fonts we select govern whether a software app feels like a high-tech control deck, an antique letterpress journal, or a clinical medical chart. 

In this essay, we will review the creative chemistry of combining high-contrast Serifs (typifying literary depth) with Monospaced font faces (typifying technical, humble mechanics).

---

## Tension and Harmony

Great design relies on contrast. Traditional sans-serif clean pairings (like Helvetica on Inter) are reliable but can feel anonymous. By introducing two stylistic extremes, we create an attractive visual tension:

*   **The Serif (Playfair Display / Georgia):** Expressive, warm, historic. Serifs are readable in long form because their strokes mimic hand-drawn calligraphy. They introduce romance and writerly focus.
*   **The Mono (JetBrains Mono / Fira Code):** Exacting, technical, plain. Monospace carries zero ego; it is the language of compile logs, raw drafts, and terminal shells. It feels transparent, raw, and structure-driven.

By letting large editorial headings live in a refined serif, and metadata (dates, categories, author stats) live in a compact mono, you build a gorgeous layout that feels both humanistic and structurally precise.

\`\`\`css
/* Styling guidelines for the Editorial look */
.article-title {
  font-family: var(--font-serif);
  font-weight: 700;
  letter-spacing: -0.02em;
}

.article-meta {
  font-family: var(--font-mono);
  text-transform: uppercase;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
}
\`\`\`

---

## Rules of Engagement

When styling editorial-technical hybrids, keep these guidelines in mind:

1.  **Strict Hierarchy:** Never let Serifs and Monospace compete at the same point size. Make your Serif headlines large and sweeping, and your Monospace labels crisp and small.
2.  **Sufficient Padding:** Give serif headings significant breathing room to assert their beauty. A cramped serif loses its literary elegance.
3.  **Color rest:** Keep backgrounds quiet. An off-white, light gray, or solid deep neutral charcoal ensures the letters remain the primary visual element.`
  },
  {
    id: 'distraction-free-productivity',
    title: 'Finding Flow in a Hyper-Connected Workspace',
    summary: 'A developer’s reflection on leaving noisy workspace tools behind to build a quiet sanctuary for deep, undisturbed creative work.',
    category: 'Productivity',
    tags: ['Mindfulness', 'Work', 'Minimalism'],
    date: 'April 15, 2026',
    readTime: '5 min read',
    coverImage: 'https://picsum.photos/seed/sanctuary/1200/630',
    likes: 56,
    author: {
      name: 'Hiroshi Sato',
      avatar: 'https://picsum.photos/seed/hiroshi/150/150',
      bio: 'Systems software developer, mechanical keyboard enthusiast, and minimalist builder.'
    },
    comments: [],
    content: `## The Cost of the Ping

Every notification is a micro-transaction charged against your limited cognitive stamina. It takes an average of **23 minutes and 15 seconds** to return to a deep focus state after a single minor distraction. Yet, modern knowledge workers are interrupted every 11 minutes.

We are not lacking in talent or motivation; we are lacking in uninterrupted hours.

---

## Designing a Sanctuary

To achieve flow state, we must build a system of mental and environmental filters. 

### 1. Minimal Tooling
Avoid complex platforms that require endless configuration, sorting, and tag categorization. A simple text file (\`notes.md\`) often out-performs a bloated productivity board simply because it offers zero distractions.

### 2. Time-Based Isolation
Blocks of 90 minutes are the optimal duration for human focus. Set a simple physical alarm timer, turn off browser tabs that spawn active unread badges, and dedicate that visual canvas entirely to the singular task at hand.

### 3. Auditory Stillness
Music with lyrics engages the language-processing centers of the brain, creating background cognitive friction. Prefer low-frequency brown noise, rain soundscapes, or ambient instrumental music to insulate your focus.

---

## Action Over Administration

Do not mistake administrative planning for real progress. Spending three hours color-coding tasks on a database board has the illusion of throughput, but produces zero actual output.

**Log off, quiet the screen, and write the code.**`
  }
];
