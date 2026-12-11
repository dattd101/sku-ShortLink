import { NextRequest, NextResponse } from 'next/server';
import { randomBytes } from 'node:crypto';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
export const runtime = 'nodejs';
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  let url: URL;
  try {
    if (typeof body?.url !== 'string' || body.url.length > 4096) throw Error();
    url = new URL(body.url.trim());
    if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw Error();
  } catch { return NextResponse.json({error:'Vui lòng nhập URL http:// hoặc https:// hợp lệ.'},{status:400}); }
  try {
    const base = new URL(process.env.APP_URL || req.nextUrl.origin);
    if (url.origin === base.origin) return NextResponse.json({error:'Không thể rút gọn liên kết của chính dịch vụ.'},{status:400});
    for (let i=0;i<5;i++) {
      const slug = randomBytes(6).toString('base64url');
      try {
        const link = await prisma.link.create({data:{slug,url:url.href}});
        return NextResponse.json({slug,originalUrl:link.url,shortUrl:new URL('/'+slug,base).href,clicks:0,createdAt:link.createdAt},{status:201});
      } catch(e) { if (!(e instanceof Prisma.PrismaClientKnownRequestError && e.code==='P2002')) throw e; }
    }
    return NextResponse.json({error:'Vui lòng thử lại.'},{status:503});
  } catch(e) { console.error(e); return NextResponse.json({error:'Lỗi máy chủ.'},{status:500}); }
}
