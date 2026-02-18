import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { getSupabaseClient } from '@/storage/database/supabase-client';

export async function POST(request: NextRequest) {
  try {
    const { username, password } = await request.json();

    if (!username || !password) {
      return NextResponse.json(
        { error: '用户名和密码不能为空' },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: '密码至少需要6个字符' },
        { status: 400 }
      );
    }

    const client = getSupabaseClient();

    // 检查是否已有管理员
    const { data: existingUsers, error: checkError } = await client
      .from('users')
      .select('id')
      .limit(1);

    if (checkError) {
      console.error('Database error:', checkError);
      return NextResponse.json(
        { error: '数据库错误' },
        { status: 500 }
      );
    }

    if (existingUsers && existingUsers.length > 0) {
      return NextResponse.json(
        { error: '管理员已存在，无需重复创建' },
        { status: 400 }
      );
    }

    // 加密密码
    const hashedPassword = await bcrypt.hash(password, 10);

    // 创建管理员
    const { data, error } = await client
      .from('users')
      .insert({
        username,
        password: hashedPassword,
      })
      .select()
      .single();

    if (error) {
      console.error('Create user error:', error);
      return NextResponse.json(
        { error: '创建用户失败' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: '管理员创建成功',
      user: {
        id: data.id,
        username: data.username,
      },
    });
  } catch (error) {
    console.error('Init error:', error);
    return NextResponse.json(
      { error: '服务器错误' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const client = getSupabaseClient();

  const { data: users, error } = await client
    .from('users')
    .select('id, username, created_at');

  if (error) {
    return NextResponse.json(
      { error: '查询失败' },
      { status: 500 }
    );
  }

  return NextResponse.json({
    exists: users && users.length > 0,
    users,
  });
}
