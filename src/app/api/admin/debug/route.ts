import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const cookies = request.cookies;
  const authToken = cookies.get('auth-token');

  return NextResponse.json({
    hasToken: !!authToken,
    tokenLength: authToken?.value?.length || 0,
    tokenPreview: authToken?.value?.substring(0, 30) + '...',
    allCookies: cookies.getAll().map(c => ({
      name: c.name,
      valueLength: c.value?.length || 0,
      valuePreview: c.value?.substring(0, 20) + '...',
    })),
  });
}
