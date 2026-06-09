import Image from 'next/image';
import Link from 'next/link';
import { Heart, ChevronDown, ChevronRight } from 'lucide-react';
import { products } from '@/lib/data';

export default function Catalog() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 py-12">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-8 border-b-8 border-black pb-12">
         <h1 className="text-7xl md:text-[120px] font-black tracking-[-0.05em] uppercase leading-[0.8] m-0 p-0 text-black italic">
           КАТАЛОГ
         </h1>
         <div className="flex flex-col gap-4 max-w-[400px]">
           <p className="text-gray-800 text-sm leading-relaxed font-bold italic uppercase tracking-widest text-right">
             Наш каталог включает огромный выбор запчастей для всех марок и моделей мотоциклов. Быстрая доставка.
           </p>
           <div className="border-2 border-black px-4 py-3 flex items-center justify-between text-xs font-bold uppercase tracking-widest cursor-pointer w-full mt-2 hover:bg-red-600 hover:text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-all group">
             <span>Сначала популярные</span>
             <ChevronDown className="w-4 h-4 text-black group-hover:text-white" strokeWidth={3} />
           </div>
         </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8 lg:gap-16">
        
        {/* Sidebar Filters */}
        <aside className="w-full md:w-[250px] flex-shrink-0 flex flex-col gap-6">
           <h3 className="text-[10px] uppercase font-bold text-gray-400 tracking-[0.2em] mb-2">ФИЛЬТРЫ</h3>
           
           <div className="border-b-4 gap-4 pb-4 border-black">
             <div className="flex items-center justify-between text-black text-sm font-black uppercase tracking-widest cursor-pointer mb-4">
                <span>Категория</span>
                <ChevronDown className="w-4 h-4 text-black" strokeWidth={3} />
             </div>
             
             {/* Open Example */}
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Тормозная Система</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Пластик и Зеркала</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-black text-xs font-bold uppercase tracking-widest cursor-pointer mb-4">
                <span>Охлаждение</span><ChevronDown className="w-4 h-4" strokeWidth={3} />
             </div>
             
             {/* Checkboxes */}
             <div className="flex flex-col gap-3 ml-2 mb-6">
                <label className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hover:text-black group">
                  <div className="w-4 h-4 border-2 border-black rounded-none group-hover:bg-red-600 transition" />
                  <span>Бачки</span>
                  <span className="ml-auto text-[10px] text-gray-400">15</span>
                </label>
                <label className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hover:text-black group">
                  <div className="w-4 h-4 border-2 border-black rounded-none group-hover:bg-red-600 transition" />
                  <span>Вентиляторы</span>
                  <span className="ml-auto text-[10px] text-gray-400">23</span>
                </label>
                <label className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hover:text-black group">
                  <div className="w-4 h-4 border-2 border-black rounded-none group-hover:bg-red-600 transition" />
                  <span>Шланги</span>
                  <span className="ml-auto text-[10px] text-gray-400">5</span>
                </label>
                <label className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hover:text-black group">
                  <div className="w-4 h-4 border-2 border-black rounded-none group-hover:bg-red-600 transition" />
                  <span>Радиаторы</span>
                  <span className="ml-auto text-[10px] text-gray-400">27</span>
                </label>
                <label className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hover:text-black group">
                  <div className="w-4 h-4 border-2 border-black rounded-none group-hover:bg-red-600 transition" />
                  <span>Термостаты</span>
                  <span className="ml-auto text-[10px] text-gray-400">13</span>
                </label>
                <label className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-800 cursor-pointer hover:text-black group">
                  <div className="w-4 h-4 border-2 border-black rounded-none group-hover:bg-red-600 transition" />
                  <span>Помпы</span>
                  <span className="ml-auto text-[10px] text-gray-400">17</span>
                </label>
             </div>

             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Электрика</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Двигатель</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Жидкости и Фильтры</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Прочее</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Подвеска</span><ChevronRight className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-between text-gray-600 text-xs font-bold uppercase tracking-widest cursor-pointer mb-3 hover:text-black hover:line-through transition">
                <span>Трансмиссия</span><ChevronRight className="w-4 h-4" />
             </div>
           </div>

           <div className="border-b-4 pb-4 border-black">
             <div className="flex items-center justify-between text-black text-sm font-black uppercase tracking-widest cursor-pointer">
                <span>Бренд</span>
                <ChevronDown className="w-4 h-4 text-black" strokeWidth={3} />
             </div>
           </div>

           <div className="border-b-4 pb-4 border-black">
             <div className="flex items-center justify-between text-black text-sm font-black uppercase tracking-widest cursor-pointer mb-4">
                <span>Цена</span>
                <ChevronDown className="w-4 h-4 text-black" strokeWidth={3} />
             </div>
             <div className="flex items-center gap-2 mb-6 text-black font-bold text-xs uppercase">
                <div className="flex-1 bg-white border-2 border-black p-3 flex justify-between shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span>2234</span>
                  <span>₽</span>
                </div>
                <span className="text-black">-</span>
                <div className="flex-1 bg-white border-2 border-black p-3 flex justify-between shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span>5432</span>
                  <span>₽</span>
                </div>
             </div>
             <div className="w-full h-2 bg-white relative rounded-none border-2 border-black">
                <div className="absolute left-[10%] right-[30%] top-[-2px] bottom-[-2px] bg-red-600 border-y-2 border-black"></div>
                <div className="absolute left-[10%] top-1/2 -translate-y-1/2 w-4 h-6 bg-black cursor-pointer"></div>
                <div className="absolute right-[30%] top-1/2 -translate-y-1/2 w-4 h-6 bg-black cursor-pointer"></div>
             </div>
           </div>
           
           <div className="border-b-4 pb-4 border-black">
             <div className="flex items-center justify-between text-black text-sm font-black uppercase tracking-widest cursor-pointer">
                <span>Дополнительно</span>
                <ChevronDown className="w-4 h-4 text-black" strokeWidth={3} />
             </div>
           </div>

           <button className="w-full bg-black hover:bg-red-600 hover:text-white hover:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest py-4 transition-all mt-6 border-2 border-transparent hover:border-black">
             ПОКАЗАТЬ РЕЗУЛЬТАТЫ
           </button>
           <button className="text-[10px] font-bold uppercase tracking-widest text-gray-500 text-left hover:text-black hover:line-through mt-2 transition">
             Сбросить всё
           </button>

        </aside>

        {/* Product Grid */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {products.map((product) => (
            <div key={product.id} className="relative bg-white border-[3px] border-black hover:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:-translate-x-1 transition-all duration-300 flex flex-col group p-6">
               <button className="absolute top-4 right-4 text-black hover:bg-red-600 hover:text-white z-10 transition border-2 border-black p-2 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px] bg-white">
                 <Heart className="w-5 h-5" strokeWidth={2.5} />
               </button>
               
               <Link href={`/product/${product.id}`} className="relative w-full aspect-square mb-6 border-b-2 border-black/10">
                 <Image src={product.image} alt={product.name} fill className="object-contain p-6 mix-blend-multiply group-hover:scale-110 transition duration-500" />
               </Link>

               <div className="mt-auto flex flex-col gap-2">
                 <Link href={`/product/${product.id}`} className="text-sm font-black tracking-widest hover:line-through transition line-clamp-2 uppercase min-h-[40px] text-black">
                   {product.name}
                 </Link>
                 <p className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase mt-1">АРТИКУЛ: {product.sku}</p>
                 
                 <div className="flex items-center justify-between mt-6">
                   <div className="text-2xl font-black italic tracking-tighter">₽{product.price}</div>
                   <button className="bg-red-600 hover:bg-black hover:text-white text-white px-6 py-2.5 text-[10px] font-bold uppercase tracking-widest transition border-2 border-black rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[2px] active:translate-y-[2px]">
                     В КОРЗИНУ
                   </button>
                 </div>
               </div>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}
