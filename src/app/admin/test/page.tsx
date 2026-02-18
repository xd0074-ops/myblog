'use client';

import { useEffect, useState } from 'react';

export default function AuthTestPage() {
  const [cookieInfo, setCookieInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const checkCookies = () => {
    // 检查浏览器中的 cookie
    const cookies = document.cookie;
    const hasToken = cookies.includes('auth-token');
    const tokenMatch = cookies.match(/auth-token=([^;]+)/);
    const tokenValue = tokenMatch ? tokenMatch[1] : null;

    setCookieInfo({
      documentCookie: cookies.substring(0, 100) + '...',
      hasToken,
      tokenLength: tokenValue?.length || 0,
      tokenPreview: tokenValue?.substring(0, 30) + '...',
    });

    setLoading(false);
  };

  const setCookieManually = () => {
    const token = prompt('请粘贴你的 token:');
    if (token) {
      document.cookie = `auth-token=${token}; path=/; max-age=604800`;
      checkCookies();
    }
  };

  const clearCookies = () => {
    document.cookie = 'auth-token=; path=/; max-age=0';
    checkCookies();
  };

  const testAuthAPI = async () => {
    try {
      const response = await fetch('/api/admin/auth', {
        credentials: 'include',
      });
      const data = await response.json();
      alert(JSON.stringify(data, null, 2));
    } catch (err) {
      alert('Error: ' + err);
    }
  };

  const testDebugAPI = async () => {
    try {
      const response = await fetch('/api/admin/debug', {
        credentials: 'include',
      });
      const data = await response.json();
      alert(JSON.stringify(data, null, 2));
    } catch (err) {
      alert('Error: ' + err);
    }
  };

  useEffect(() => {
    checkCookies();
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6">认证测试页面</h1>

        {loading ? (
          <div className="text-slate-600">加载中...</div>
        ) : (
          <div className="space-y-6">
            {/* Cookie 信息 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">浏览器 Cookie 信息</h2>
              <div className="space-y-2 font-mono text-sm">
                <div><strong>Document Cookie:</strong> {cookieInfo?.documentCookie}</div>
                <div><strong>Has Token:</strong> {cookieInfo?.hasToken ? '✅ Yes' : '❌ No'}</div>
                <div><strong>Token Length:</strong> {cookieInfo?.tokenLength}</div>
                <div><strong>Token Preview:</strong> {cookieInfo?.tokenPreview}</div>
              </div>

              <div className="mt-4 flex gap-2">
                <button
                  onClick={checkCookies}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                >
                  刷新检查
                </button>
                <button
                  onClick={setCookieManually}
                  className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
                >
                  手动设置 Token
                </button>
                <button
                  onClick={clearCookies}
                  className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded"
                >
                  清除 Cookie
                </button>
              </div>
            </div>

            {/* API 测试 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-semibold mb-4">API 测试</h2>
              <div className="flex gap-2">
                <button
                  onClick={testAuthAPI}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded"
                >
                  测试 /api/admin/auth
                </button>
                <button
                  onClick={testDebugAPI}
                  className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded"
                >
                  测试 /api/admin/debug
                </button>
              </div>
            </div>

            {/* 说明 */}
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">使用说明</h2>
              <ol className="list-decimal list-inside space-y-2 text-slate-700">
                <li>点击"刷新检查"查看当前浏览器的 cookie 状态</li>
                <li>如果没有 token，尝试登录后再回来检查</li>
                <li>点击"测试 /api/admin/auth"检查服务器是否能读取 cookie</li>
                <li>点击"测试 /api/admin/debug"查看服务器收到的 cookie 详情</li>
              </ol>
            </div>

            <div className="mt-6">
              <a href="/admin/login" className="text-blue-600 hover:text-blue-700">
                ← 返回登录页
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
