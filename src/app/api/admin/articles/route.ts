import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';
import { verifyAuth } from '@/lib/auth';

// 获取文章列表
export async function GET(request: NextRequest) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const client = getSupabaseClient();
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1');
    const pageSize = parseInt(searchParams.get('pageSize') || '10');

    const { data: articles, error } = await client
      .from('articles')
      .select('*')
      .order('created_at', { ascending: false })
      .range((page - 1) * pageSize, page * pageSize - 1);

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: '查询失败' }, { status: 500 });
    }

    // 获取总数
    const { count } = await client
      .from('articles')
      .select('*', { count: 'exact', head: true });

    return NextResponse.json({
      articles,
      pagination: {
        page,
        pageSize,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / pageSize),
      },
    });
  } catch (error) {
    console.error('Get articles error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

// 创建文章
export async function POST(request: NextRequest) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json();
    const { title, content, summary, categoryId, slug } = body;

    if (!title || !content || !slug) {
      return NextResponse.json(
        { error: '标题、内容和slug不能为空' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    // 检查 slug 是否已存在
    const { data: existing } = await client
      .from('articles')
      .select('id')
      .eq('slug', slug)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({ error: '该slug已存在' }, { status: 400 });
    }

    const { data, error } = await client
      .from('articles')
      .insert({
        title,
        content,
        summary,
        category_id: categoryId,
        slug,
        is_published: body.isPublished || false,
        published_at: body.isPublished ? new Date().toISOString() : null,
      })
      .select()
      .single();

    if (error) {
      console.error('Create article error:', error);
      return NextResponse.json({ error: '创建失败' }, { status: 500 });
    }

    return NextResponse.json({ success: true, article: data });
  } catch (error) {
    console.error('Create article error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
