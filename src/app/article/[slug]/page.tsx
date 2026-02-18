'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string | null;
  published_at: string;
  view_count: number;
}

export default function ArticleDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [article, setArticle] = useState<Article | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchArticle();
  }, [params.slug]);

  const fetchArticle = async () => {
    try {
      const response = await fetch(`/api/articles/${params.slug}`);
      const data = await response.json();

      if (response.ok) {
        setArticle(data.article);
      } else if (response.status === 404) {
        router.push('/');
      }
    } catch (err) {
      console.error('Fetch article error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-600">加载中...</div>
      </div>
    );
  }

  if (!article) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* 头部 */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="text-slate-600 hover:text-slate-900"
            >
              ← 返回首页
            </Link>
            <div className="text-sm text-slate-500">
              {article.view_count} 次阅读
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <article className="bg-white rounded-lg shadow-sm p-8">
          {/* 标题 */}
          <h1 className="text-4xl font-bold text-slate-900 mb-6">
            {article.title}
          </h1>

          {/* 元信息 */}
          <div className="flex items-center gap-4 text-sm text-slate-500 pb-6 border-b border-slate-200 mb-8">
            <time>
              {new Date(article.published_at).toLocaleDateString('zh-CN', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}
            </time>
          </div>

          {/* 文章内容 */}
          <div
            className="prose prose-slate prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {/* 返回按钮 */}
          <div className="mt-12 pt-8 border-t border-slate-200">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              ← 返回首页
            </Link>
          </div>
        </article>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} 我的博客. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
