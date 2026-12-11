import { NextRequest, NextResponse } from 'next/server';
import { createLink } from '@/lib/links';
export const runtime = 'nodejs';
const headers = { 'Cache-Control': 'no-store' };
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  let url: URL;
  try {
    if (typeof body?.url !== 'string' || body.url.length > 4096) throw Error();
    url = new URL(body.url.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw Error();
  } catch { return NextResponse.json({error:'Vui lòng nhập URL http:// hoặc https:// hợp lệ.'},{status:400,headers}); }
  try {
    const base = new URL(process.env.APP_URL || req.nextUrl.origin);
    if (url.origin === base.origin || url.origin === req.nextUrl.origin) return NextResponse.json({error:'Không thể rút gọn liên kết của chính dịch vụ.'},{status:400,headers});
    const link = createLink(url.href);
    if (!link) return NextResponse.json({error:'Máy chủ đang đầy. Vui lòng thử lại sau.'},{status:503,headers});
    return NextResponse.json({shortUrl:new URL('/'+link.slug,base).href,expiresAt:link.expiresAt},{status:201,headers});
  } catch { return NextResponse.json({error:'Lỗi máy chủ.'},{status:500,headers}); }
}
