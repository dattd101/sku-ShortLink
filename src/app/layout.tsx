import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'ShortLink – Rút gọn liên kết',description:'Rút gọn và chia sẻ liên kết dễ dàng.'};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="vi"><body>{children}</body></html>}
