/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Comment {
  id: string;
  authorName: string;
  authorAvatar: string;
  content: string;
  date: string;
}

export interface Author {
  name: string;
  avatar: string;
  bio: string;
}

export interface Post {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: string;
  tags: string[];
  date: string;
  readTime: string;
  coverImage: string;
  author: Author;
  isCustom?: boolean;
  likes: number;
  comments: Comment[];
}
