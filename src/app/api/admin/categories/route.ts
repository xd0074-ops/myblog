import { NextRequest, NextResponse } from 'next/server';
import { getSupabaseClient } from '@/storage/database/supabase-client';
import { verifyAuth } from '@/lib/auth';

// 获取分类列表
export async function GET(request: NextRequest) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const client = getSupabaseClient();
    const { data: categories, error } = await client
      .from('categories')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Database error:', error);
      return NextResponse.json({ error: '查询失败' }, { status: 500 });
    }

    return NextResponse.json({ categories });
  } catch (error) {
    console.error('Get categories error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}

// 创建分类
export async function POST(request: NextRequest) {
  try {
    const authUser = verifyAuth(request);
    if (!authUser) {
      return NextResponse.json({ error: '未登录' }, { status: 401 });
    }

    const body = await request.json();
    const { name, slug, description } = body;

    if (!name || !slug) {
      return NextResponse.json(
        { error: '名称和slug不能为空' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    // 检查 slug 是否已存在
    const { data: existing } = await client
      .from('categories')
      .select('id')
      .eq('slug', slug)
      .limit(1);

    if (existing && existing.length > 0) {
      return NextResponse.json({ error: '该slug已存在' }, { status: 400 });
    }

    const { data, error } = await client
      .from('categories')
      .insert({
        name,
        slug,
        description,
      })
      .select()
      .single();

    if (error) {
      console.error('Create category error:', error);
      return NextResponse.json({ error: '创建失败' }, { status: 500 });
    }

    return NextResponse.json({ success: true, category: data });
  } catch (error) {
    console.error('Create category error:', error);
    return NextResponse.json({ error: '服务器错误' }, { status: 500 });
  }
}
