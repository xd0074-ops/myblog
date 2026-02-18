'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  published_at: string;
  view_count: number;
}

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/articles');
      const data = await response.json();

      if (response.ok) {
        setArticles(data.articles || []);
      }
    } catch (err) {
      console.error('Fetch articles error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* 头部 */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900">我的博客</h1>
              <p className="text-slate-600 mt-1">分享技术，记录生活</p>
            </div>
            <Link
              href="/admin"
              className="text-sm text-slate-600 hover:text-slate-900"
            >
              管理入口
            </Link>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="text-center text-slate-600">加载中...</div>
        ) : articles.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-slate-600 text-lg mb-2">还没有发布的文章</p>
            <p className="text-slate-500">请登录管理后台发布第一篇文章</p>
          </div>
        ) : (
          <div className="space-y-8">
            {articles.map((article) => (
              <article
                key={article.id}
                className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 p-6"
              >
                <Link href={`/article/${article.slug}`}>
                  <h2 className="text-2xl font-bold text-slate-900 hover:text-blue-600 transition-colors">
                    {article.title}
                  </h2>
                </Link>

                {article.summary && (
                  <p className="text-slate-600 mt-3 line-clamp-2">
                    {article.summary}
                  </p>
                )}

                <div className="flex items-center gap-4 mt-4 text-sm text-slate-500">
                  <time>
                    {new Date(article.published_at).toLocaleDateString('zh-CN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </time>
                  <span>·</span>
                  <span>{article.view_count} 次阅读</span>
                </div>

                <Link
                  href={`/article/${article.slug}`}
                  className="inline-block mt-4 text-blue-600 hover:text-blue-700 font-medium"
                >
                  阅读全文 →
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} 我的博客. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
