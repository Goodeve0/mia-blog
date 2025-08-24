'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

interface Post {
  id: number;
  title: string;
  content: string;
  author: string;
  summary: string;
  isEncrypted: boolean;
  created_at: string;
}

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);

  // 获取文章列表
  const fetchPosts = async () => {
    try {
      const response = await fetch('http://localhost:7001/api/posts', {
        credentials: 'include',
      });
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  // 页面加载时获取文章列表
  useEffect(() => {
    fetchPosts();
  }, []);

  // 格式化日期
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* 文章列表 */}
      <div className="space-y-6">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow"
          >
            <div className="text-gray-500 text-sm mb-2">{formatDate(post.created_at)}</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2 hover:text-sky-600 transition-colors">
              <Link href={`/blog/${post.id}`}>{post.title}</Link>
            </h2>
            <div className="mb-3">
              <span className="inline-block bg-sky-100 text-sky-800 rounded-full px-3 py-1 text-sm">
                {post.isEncrypted ? '加密文章' : '公开文章'}
              </span>
            </div>
            <p className="text-gray-600 leading-relaxed">{post.summary || '暂无摘要'}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
