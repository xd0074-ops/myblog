import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';

// 获取单篇文章（增加阅读量）
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const client = getSupabaseClient();

    // 获取文章
    const { data: article, error } = await client
      .from('articles')
      .select('*')
      .eq('slug', slug)
      .eq('is_published', true)
      .single();

    if (error || !article) {
      return NextResponse.json({ error: '文章不存在' }, { status: 404 });
    }

    // 增加阅读量
    await client
      .from('articles')
      .update({
        view_count: (article.view_count || 0) + 1,
      })
      .eq('id', article.id);

    return NextResponse.json({ article: { ...article, view_count: (article.view_count || 0) + 1 } });
  } catch (error) {
    console.error('Get article error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
