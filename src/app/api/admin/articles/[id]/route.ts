import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';
import { verifyAuth } from '@/lib/auth';

// 获取单篇文章
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { id } = await params;
    const client = getSupabaseClient();
    const { data: article, error } = await client
      .from('articles')
      .select('*')
      .eq('id', id)
      .single();

    if (error || !article) {
      return NextResponse.json({ error: '文章不存在' }, { status: 404 });
    }

    return NextResponse.json({ article });
  } catch (error) {
    console.error('Get article error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

// 更新文章
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { title, content, summary, categoryId, slug, isPublished } = body;

    if (!title || !content || !slug) {
      return NextResponse.json(
        { error: '标题、内容和slug不能为空' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    // 检查 slug 是否被其他文章使用
    const { data: existing } = await client
      .from('articles')
      .select('id')
      .eq('slug', slug)
      .neq('id', id)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({ error: '该slug已被其他文章使用' }, { status: 400 });
    }

    // 构建更新数据
    const updateData: any = {
      title,
      content,
      summary,
      category_id: categoryId,
      slug,
      is_published: isPublished,
      updated_at: new Date().toISOString(),
    };

    // 如果从未发布改为已发布，设置发布时间
    const { data: current } = await client
      .from('articles')
      .select('is_published, published_at')
      .eq('id', id)
      .single();

    if (current && !current.is_published && isPublished) {
      updateData.published_at = new Date().toISOString();
    }

    const { data: article, error } = await client
      .from('articles')
      .update(updateData)
      .eq('id', id)
      .select()
      .single();

    if (error || !article) {
      return NextResponse.json({ error: '更新失败' }, { status: 500 });
    }

    return NextResponse.json({ success: true, article });
  } catch (error) {
    console.error('Update article error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

// 删除文章
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const { id } = await params;
    const client = getSupabaseClient();
    const { error } = await client
      .from('articles')
      .delete()
      .eq('id', id);

    if (error) {
      console.error('Delete article error:', error);
      return NextResponse.json({ error: '删除失败' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete article error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
