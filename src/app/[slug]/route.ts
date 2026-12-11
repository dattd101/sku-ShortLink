import { NextResponse } from 'next/server';
import { getLink } from '@/lib/links';
export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export async function GET(_req: Request, {params}: {params: Promise<{slug:string}>}) {
  const {slug} = await params;
  const entry = getLink(slug);
  const headers = {'Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
  if (entry) return NextResponse.redirect(entry.url,{status:302,headers});
  return new NextResponse(`<!doctype html><html lang="vi"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Liên kết hết hạn</title><body style="background:#f8fafc;color:#0f172a;font-family:system-ui;text-align:center;padding:15vh 20px"><h1>Liên kết không khả dụng</h1><p>Liên kết đã hết hạn hoặc không tồn tại.</p><a href="/" style="color:#2563eb">Tạo liên kết mới</a></body></html>`,{status:404,headers:{...headers,'Content-Type':'text/html; charset=utf-8'}});
}
