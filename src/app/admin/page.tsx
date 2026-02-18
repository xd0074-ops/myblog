'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface Article {
  id: string;
  title: string;
  slug: string;
  summary: string | null;
  is_published: boolean;
  created_at: string;
  view_count: number;
}

export default function AdminPage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState<{ username: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
    fetchArticles();
  }, []);

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/admin/auth', {
        credentials: 'include',  // 确保包含 cookies
      });

      if (response.status === 401) {
        router.push('/admin/login');
        return;
      }

      const data = await response.json();
      if (data.error) {
        router.push('/admin/login');
        return;
      }

      if (data.success && data.user) {
        setUser(data.user);
      }
    } catch (err) {
      // 忽略错误，继续加载文章
      console.error('Auth check error:', err);
    }
  };

  const fetchArticles = async () => {
    try {
      const response = await fetch('/api/admin/articles', {
        credentials: 'include',  // 确保包含 cookies
      });
      const data = await response.json();

      if (response.ok) {
        setArticles(data.articles || []);
      } else if (response.status === 401) {
        router.push('/admin/login');
      } else {
        console.error('Fetch articles failed:', data);
      }
    } catch (err) {
      console.error('Fetch articles error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除这篇文章吗？')) {
      return;
    }

    try {
      const response = await fetch(`/api/admin/articles/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        setArticles(articles.filter(a => a.id !== id));
      } else {
        alert('删除失败');
      }
    } catch (err) {
      alert('删除失败');
    }
  };

  const handleLogout = () => {
    document.cookie = 'auth-token=; path=/; max-age=0';
    router.push('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-slate-600">加载中...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-slate-900">博客管理后台</h1>
            <div className="flex items-center gap-4">
              <Link
                href="/"
                target="_blank"
                className="text-slate-600 hover:text-slate-900"
              >
                查看网站
              </Link>
              <button
                onClick={handleLogout}
                className="text-red-600 hover:text-red-700"
              >
                退出登录
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-semibold text-slate-900">文章列表</h2>
            <Link
              href="/admin/categories"
              className="text-blue-600 hover:text-blue-700 text-sm"
            >
              管理分类 →
            </Link>
          </div>
          <Link
            href="/admin/article/new"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
          >
            新建文章
          </Link>
        </div>

        {articles.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <p className="text-slate-600 mb-4">还没有文章</p>
            <Link
              href="/admin/article/new"
              className="text-blue-600 hover:text-blue-700"
            >
              创建第一篇文章 →
            </Link>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-700">
                    标题
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-700">
                    状态
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-700">
                    阅读量
                  </th>
                  <th className="text-left px-6 py-3 text-sm font-medium text-slate-700">
                    创建时间
                  </th>
                  <th className="text-right px-6 py-3 text-sm font-medium text-slate-700">
                    操作
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {articles.map((article) => (
                  <tr key={article.id} className="hover:bg-slate-50">
                    <td className="px-6 py-4">
                      <div>
                        <Link
                          href={`/admin/article/${article.id}`}
                          className="text-slate-900 font-medium hover:text-blue-600"
                        >
                          {article.title}
                        </Link>
                        <p className="text-sm text-slate-500 mt-1">
                          /article/{article.slug}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      {article.is_published ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          已发布
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          草稿
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-slate-600">
                      {article.view_count || 0}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(article.created_at).toLocaleDateString('zh-CN')}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        href={`/admin/article/${article.id}`}
                        className="text-blue-600 hover:text-blue-700 mr-4"
                      >
                        编辑
                      </Link>
                      <button
                        onClick={() => handleDelete(article.id)}
                        className="text-red-600 hover:text-red-700"
                      >
                        删除
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
