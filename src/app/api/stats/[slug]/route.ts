import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';
export const dynamic='force-dynamic';
export async function GET(_req:Request,{params}:{params:Promise<{slug:string}>}) {
  try {
    const {slug}=await params;
    const link=await prisma.link.findUnique({where:{slug},select:{clicks:true}});
    return NextResponse.json(link ?? {error:'Không tìm thấy'},{status:link?200:404,headers:{'Cache-Control':'no-store'}});
  } catch {return NextResponse.json({error:'Lỗi máy chủ'},{status:500});}
}
