import { NextResponse } from 'next/server';
import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
export const dynamic = 'force-dynamic';
export async function GET(_req: Request, {params}:{params:Promise<{slug:string}>}) {
  const {slug}=await params;
  try {
    const link=await prisma.link.update({where:{slug},data:{clicks:{increment:1}}});
    return NextResponse.redirect(link.url,{status:302,headers:{'Cache-Control':'no-store'}});
  } catch(e) {
    if(e instanceof Prisma.PrismaClientKnownRequestError && e.code==='P2025') return new Response('Liên kết không tồn tại.',{status:404,headers:{'Content-Type':'text/plain; charset=utf-8'}});
    return new Response('Server error',{status:500});
  }
}
