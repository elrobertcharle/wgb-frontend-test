// app/api/photos/route.ts
import { NextResponse } from 'next/server';
import { fetchImages } from '@/modules/observation/flickr';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const page = parseInt(searchParams.get('page') || '1', 10);
  const limit = parseInt(searchParams.get('limit') || '20', 10);

  try {
    const photos = await fetchImages({ page, limit });
    return NextResponse.json(photos);
  } catch (error) {
    console.error("API Route Error:", error);
    return new NextResponse('Error fetching images', { status: 500 });
  }
}