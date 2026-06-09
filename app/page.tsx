import Image from 'next/image';
import Link from 'next/link';
import { Search } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full overflow-hidden pt-8 pb-16 md:pb-24">
        <div className="max-w-[1400px] mx-auto px-6">
          <div className="relative text-center mb-12 md:mb-20">
            <div className="absolute left-0 top-1/2 -translate-y-1/2 hidden lg:block">
              <div className="rotate-[-90deg] whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">Честные Цены</div>
            </div>
            <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden lg:block">
              <div className="rotate-[-90deg] whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.5em] text-gray-400">Быстрая Доставка</div>
            </div>

            <h1 className="text-[14vw] md:text-[180px] lg:text-[200px] font-black tracking-[-0.05em] uppercase leading-[0.8] text-black">
              <span className="italic border-b-8 border-black pr-4 text-red-600">МОТО</span><br/>ЗАПЧАСТИ
            </h1>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-8 max-w-[1000px] mx-auto">
            <p className="text-gray-800 text-sm leading-relaxed font-bold italic max-w-xs text-center md:text-left">
              Мы предлагаем надежные запчасти для всех видов мотоциклов. Все детали в одном месте, с гарантией качества и быстрой доставкой!
            </p>
            <Link href="/catalog" className="shrink-0 w-32 h-32 md:w-40 md:h-40 bg-red-600 rounded-full flex flex-col items-center justify-center cursor-pointer hover:bg-black hover:text-white transition-colors duration-300 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 border border-black text-white">
              <span className="text-xs font-bold uppercase tracking-widest text-center">КАТАЛОГ<br/>→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Search Strip */}
      <section className="max-w-[1400px] mx-auto px-6 py-8 border-t-4 border-black">
        <div className="border border-black flex flex-col md:flex-row gap-0 bg-black p-0.5">
           <input type="text" placeholder="Введите VIN код" className="flex-1 bg-white outline-none text-xs font-bold uppercase tracking-widest px-5 py-5 text-black placeholder-gray-400" />
           <input type="text" placeholder="Поиск по номеру" className="flex-1 bg-white outline-none text-xs font-bold uppercase tracking-widest px-5 py-5 text-black placeholder-gray-400 border-l border-r border-black" />
           
           <div className="flex-1 bg-white relative border-r border-black">
             <select className="w-full h-full outline-none text-xs font-bold uppercase tracking-widest px-5 py-5 text-black appearance-none bg-transparent">
               <option>Выберите марку мото</option>
             </select>
             <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-black text-xs font-bold">▼</div>
           </div>
           
           <div className="flex-1 bg-white relative">
             <select className="w-full h-full outline-none text-xs font-bold uppercase tracking-widest px-5 py-5 text-black appearance-none bg-transparent">
               <option>Выберите модель</option>
             </select>
             <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-black text-xs font-bold">▼</div>
           </div>

           <button className="flex-shrink-0 bg-red-600 hover:bg-white text-white font-bold text-xs uppercase tracking-widest px-12 py-5 transition flex items-center justify-center gap-3 hover:text-black">
             <Search className="w-4 h-4" strokeWidth={3} /> НАЙТИ ДЕТАЛЬ
           </button>
        </div>
      </section>

      {/* Popular Categories */}
      <section className="max-w-[1400px] mx-auto px-6 py-12 md:py-24 mb-20 border-t-8 border-black">
        <h2 className="text-center text-5xl md:text-8xl font-black mb-16 tracking-[-0.05em] uppercase italic">ПОПУЛЯРНЫЕ КАТЕГОРИИ</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 bg-black border-4 border-black mx-auto w-full max-w-[1200px] select-none">
          
          <div className="bg-white relative p-8 flex flex-col justify-end group overflow-hidden md:col-start-1 md:row-start-1 md:row-span-2 min-h-[400px] md:min-h-0 border-[0.5px] border-black hover:bg-red-600 transition-colors duration-500">
            <div className="absolute inset-x-0 top-0 bottom-16 flex items-center justify-center p-4">
              <Image src="https://picsum.photos/seed/motoengine8/800/800" alt="Engine Parts" fill className="object-contain mix-blend-multiply opacity-90 group-hover:scale-105 transition duration-500 p-8" />
            </div>
            <span className="relative z-10 text-xs font-bold uppercase tracking-widest px-4 py-2 border border-black bg-white inline-flex w-fit group-hover:text-black">Детали Двигателя</span>
          </div>

          <div className="bg-white p-12 flex items-center justify-center md:col-start-2 md:row-start-1 min-h-[250px] border-[0.5px] border-black text-center">
            <p className="text-gray-800 text-sm max-w-[200px] leading-relaxed font-bold uppercase tracking-widest">
              Ознакомьтесь с нашими самыми популярными категориями, чтобы найти лучшие варианты для вашего байка.
            </p>
          </div>

          <div className="bg-white relative p-6 flex flex-col justify-end items-start group overflow-hidden md:col-start-3 md:row-start-1 min-h-[300px] border-[0.5px] border-black hover:bg-red-600 transition-colors duration-500">
            <div className="absolute inset-x-0 top-0 bottom-12 flex items-center justify-center p-4">
              <Image src="https://picsum.photos/seed/motosparkplug/400/400" alt="Electronics" fill className="object-contain mix-blend-multiply p-10 group-hover:scale-105 transition duration-500" />
            </div>
            <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest mt-auto border border-black px-3 py-1 bg-white group-hover:text-black">Электрика</span>
          </div>
          
          <div className="bg-white relative p-6 flex flex-col justify-end items-start group overflow-hidden md:col-start-2 md:row-start-2 min-h-[300px] border-[0.5px] border-black hover:bg-red-600 transition-colors duration-500">
             <div className="absolute inset-x-0 top-0 bottom-12 flex items-center justify-center p-4">
               <Image src="https://picsum.photos/seed/motobrake10/400/400" alt="Braking System" fill className="object-contain mix-blend-multiply p-8 group-hover:scale-105 transition duration-500" />
             </div>
            <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest mt-auto border border-black px-3 py-1 bg-white group-hover:text-black">Тормозная Система</span>
          </div>

          <div className="bg-black md:col-start-3 md:row-start-2 min-h-[300px] hidden md:block border-[0.5px] border-black"></div>

          <div className="bg-white relative p-6 flex flex-col justify-end items-start group overflow-hidden md:col-start-2 md:row-start-3 min-h-[300px] border-[0.5px] border-black hover:bg-red-600 transition-colors duration-500">
             <div className="absolute inset-x-0 top-0 bottom-12 flex items-center justify-center p-4">
               <Image src="https://picsum.photos/seed/mototurbo36/400/400" alt="Exhaust & Emissions" fill className="object-contain mix-blend-multiply p-10 group-hover:scale-105 transition duration-500" />
             </div>
             <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest mt-auto border border-black px-3 py-1 bg-white group-hover:text-black">Выхлопная Система</span>
          </div>
          
          <div className="bg-white relative p-6 flex flex-col justify-end items-start group overflow-hidden md:col-start-3 md:row-start-3 min-h-[300px] border-[0.5px] border-black hover:bg-red-600 transition-colors duration-500">
             <div className="absolute inset-x-0 top-0 bottom-12 flex items-center justify-center p-4">
               <Image src="https://picsum.photos/seed/motofilter/400/400" alt="Filters & Oils" fill className="object-contain mix-blend-multiply p-10 group-hover:scale-105 transition duration-500" />
             </div>
             <span className="relative z-10 text-[10px] font-bold uppercase tracking-widest mt-auto border border-black px-3 py-1 bg-white group-hover:text-black">Фильтры и Масла</span>
          </div>
        </div>
      </section>
    </main>
  );
}
