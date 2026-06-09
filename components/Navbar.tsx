import Link from 'next/link';
import { Search, User, ShoppingCart, ChevronDown } from 'lucide-react';

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-6 py-6 max-w-[1400px] mx-auto w-full relative z-20 border-b-4 border-black">
      <Link href="/" className="flex items-center gap-2">
        <div className="font-black text-2xl tracking-widest uppercase flex items-center leading-none">
          <span className="italic">STAREX</span>
          <span className="flex items-center text-lg text-white ml-1">
            <span className="bg-red-600 text-white px-1 mt-0.5 font-bold border border-black transform -skew-x-6 w-fit">MOTO</span>
          </span>
        </div>
      </Link>
      
      <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-black">
        <Link href="/" className="hover:line-through underline decoration-2 transition">О нас</Link>
        <Link href="/" className="hover:line-through transition">Контакты</Link>
        <Link href="/" className="hover:line-through transition">Оплата & Доставка</Link>
      </div>

      <div className="flex items-center gap-6">
        <div className="hidden md:flex items-center gap-1 text-xs font-bold uppercase tracking-widest text-black cursor-pointer hover:line-through transition">
          РУС <ChevronDown className="w-4 h-4 opacity-100" strokeWidth={3} />
        </div>
        <button className="text-black hover:text-red-600 transition"><Search className="w-5 h-5" strokeWidth={3} /></button>
        <Link href="/profile" className="text-black hover:text-red-600 transition"><User className="w-5 h-5" strokeWidth={3} /></Link>
        <Link href="/catalog" className="text-black hover:text-red-600 transition"><ShoppingCart className="w-5 h-5" strokeWidth={3} /></Link>
      </div>
    </nav>
  );
}
