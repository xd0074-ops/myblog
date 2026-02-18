import { NextRequest, NextResponse } from 'next/server';
import { verifyAuth } from '@/lib/auth';

// 检查认证状态
export async function GET(request: NextRequest) {
  try {
    const cookies = request.cookies;
    const token = cookies.get('auth-token');

    console.log('Auth check - Has token:', !!token);
    console.log('Auth check - Token length:', token?.value?.length || 0);

    const authUser = verifyAuth(request);

    if (!authUser) {
      console.log('Auth check - Verification failed');
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    console.log('Auth check - Success for user:', authUser.username);
    return NextResponse.json({
      success: true,
      user: {
        username: authUser.username,
      },
    });
  } catch (error) {
    console.error('Auth check error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
