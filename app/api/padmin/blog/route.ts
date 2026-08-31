import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const storeId = req.headers.get('x-store-id');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'SECURITY VIOLATION: Falta el header x-store-id obligatorio.' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const status = searchParams.get('status') as 'published' | 'draft' | undefined;

    const posts = db.getBlogPostsByStore(storeId, status || undefined);
    return NextResponse.json({ success: true, data: posts });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const storeId = req.headers.get('x-store-id');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'SECURITY VIOLATION: Falta el header x-store-id obligatorio.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { title, slug, excerpt, content, coverImage, author, category, tags, status, publishedAt } = body;

    if (!title || !content) {
      return NextResponse.json(
        { success: false, error: 'El título y el contenido son obligatorios.' },
        { status: 400 }
      );
    }

    const generatedSlug = (slug || title)
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const newPost = db.createBlogPost(storeId, {
      title,
      slug: generatedSlug,
      excerpt: excerpt || title,
      content,
      coverImage: coverImage || 'https://picsum.photos/seed/blog-post/1000/600',
      author: author || 'Redacción',
      category: category || 'General',
      tags: Array.isArray(tags) ? tags : ['noticias'],
      status: status || 'published',
      publishedAt: publishedAt || new Date().toISOString(),
    });

    return NextResponse.json({ success: true, data: newPost });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const storeId = req.headers.get('x-store-id');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'SECURITY VIOLATION: Falta el header x-store-id obligatorio.' },
        { status: 403 }
      );
    }

    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID de entrada de blog requerido' }, { status: 400 });
    }

    const updated = db.updateBlogPost(storeId, id, updates);
    return NextResponse.json({ success: true, data: updated });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const storeId = req.headers.get('x-store-id');
    if (!storeId) {
      return NextResponse.json(
        { success: false, error: 'SECURITY VIOLATION: Falta el header x-store-id obligatorio.' },
        { status: 403 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ success: false, error: 'ID de entrada de blog requerido' }, { status: 400 });
    }

    const deleted = db.deleteBlogPost(storeId, id);
    return NextResponse.json({ success: true, deleted });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 400 });
  }
}
