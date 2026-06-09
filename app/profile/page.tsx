import Image from 'next/image';
import Link from 'next/link';

export default function ProfilePage() {
  return (
    <main className="max-w-[1400px] mx-auto px-6 py-12">
      <div className="text-[10px] uppercase font-bold tracking-widest text-gray-500 mb-12 flex gap-3">
        <Link href="#" className="hover:line-through transition text-black">Заказы</Link>
        <span>/</span>
        <Link href="#" className="hover:line-through transition text-black">Мои заказы</Link>
        <span>/</span>
        <span className="text-black line-through">История заказов</span>
      </div>

      <div className="flex flex-col md:flex-row gap-16 lg:gap-32">
        {/* Sidebar */}
        <aside className="w-full md:w-[250px] flex-shrink-0 flex flex-col gap-10">
          <div className="flex flex-col items-start gap-4">
            <div className="w-24 h-24 rounded-full border-[3px] border-black bg-red-600 flex items-center justify-center text-4xl font-black italic shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-white">
              ИП
            </div>
            <div className="mt-4">
               <h2 className="text-2xl font-black tracking-tighter uppercase italic mb-1 text-black">Иван Петров</h2>
               <p className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Клиент с 2018 года</p>
            </div>
          </div>

          <div className="flex flex-col gap-6">
             <h3 className="text-xs font-bold uppercase tracking-widest border-b-4 border-black pb-2 text-black">Мой аккаунт</h3>
             <ul className="flex flex-col gap-4 text-xs font-bold uppercase tracking-widest text-gray-500">
               <li><Link href="#" className="hover:text-black hover:line-through transition">Информация</Link></li>
               <li><Link href="#" className="hover:text-black hover:line-through transition">Избранное</Link></li>
               <li><Link href="#" className="hover:text-black hover:line-through transition">Способы оплаты</Link></li>
               <li><Link href="#" className="hover:text-black hover:line-through transition">Адреса доставки</Link></li>
             </ul>
          </div>

          <div className="flex flex-col gap-6">
             <h3 className="text-xs font-bold uppercase tracking-widest border-b-4 border-black pb-2 text-black">Заказы</h3>
             <ul className="flex flex-col gap-4 text-xs font-bold uppercase tracking-[0.1em] text-gray-500 pl-4 border-l-4 border-gray-200">
               <li><Link href="#" className="hover:text-black hover:line-through transition">Корзина</Link></li>
               <li className="text-black border-l-4 border-black -ml-[20px] pl-[16px]"><Link href="#" className="line-through">История Заказов</Link></li>
               <li><Link href="#" className="hover:text-black hover:line-through transition">Возвраты</Link></li>
             </ul>
          </div>
          
          <div className="flex flex-col gap-4 text-[10px] font-bold uppercase tracking-widest mt-auto pt-8 border-t border-black">
             <Link href="#" className="hover:line-through transition text-black">Выйти</Link>
             <Link href="#" className="text-gray-400 flex items-center group hover:text-black transition">
               Удалить Аккаунт <span className="ml-2 group-hover:translate-x-2 transition-transform bg-black text-white px-1 leading-none">→</span>
             </Link>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 flex flex-col border-t-8 md:border-t-0 md:border-l-8 border-black pt-12 md:pt-0 md:pl-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b-8 border-black pb-6 mb-8 gap-4">
             <h1 className="text-5xl md:text-7xl font-black tracking-[-0.05em] uppercase italic leading-none m-0">МОИ ЗАКАЗЫ</h1>
             <span className="text-white bg-red-600 font-bold text-[10px] uppercase tracking-widest border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] px-4 py-2 flex items-center justify-center">Доставлен</span>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs font-bold uppercase tracking-widest text-black mb-8 border-2 border-black p-4 gap-4 bg-gray-50">
             <span>Заказ #335330512</span>
             <span>22 Апр, 2025</span>
             <span className="sm:ml-auto">Итого: <span className="text-black font-black italic text-lg">₽21200</span></span>
          </div>

          {/* List of ordered items */}
          <div className="flex flex-col">
          
             {/* Item 1 */}
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 py-8 border-b-2 border-black border-dashed">
                <div className="w-32 h-32 bg-white relative flex-shrink-0 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 group hover:bg-red-600 transition-colors duration-300">
                  <Image src="https://picsum.photos/seed/motoshock9/400/400" alt="KYB GAS-A-JUST" fill className="object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex flex-col flex-1 w-full text-center sm:text-left">
                   <h4 className="font-black text-xl md:text-2xl tracking-tighter uppercase mb-4 leading-none">KYB GAS-A-JUST<br/><span className="text-gray-500 italic font-bold tracking-normal text-sm">(KG4515)</span></h4>
                   <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">АРТИКУЛ TEIKIN</p>
                   <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">OEM Number 43270STD</p>
                   
                   <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mt-6 gap-4">
                     <span className="text-xs font-bold uppercase tracking-widest bg-black text-white px-4 py-1">КОЛ-ВО: 1</span>
                     <span className="text-3xl font-black italic">₽4800</span>
                   </div>
                </div>
             </div>

             {/* Item 2 */}
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 py-8 border-b-2 border-black border-dashed">
                <div className="w-32 h-32 bg-white relative flex-shrink-0 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 group hover:bg-red-600 transition-colors duration-300">
                  <Image src="https://picsum.photos/seed/mototurbo2/400/400" alt="ENGINE TURBOCHARGER" fill className="object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex flex-col flex-1 w-full text-center sm:text-left">
                   <h4 className="font-black text-xl md:text-2xl tracking-tighter uppercase mb-4 leading-none">ENGINE TURBOCHARGER<br/><span className="text-gray-500 italic font-bold tracking-normal text-sm">(MA822)</span></h4>
                   <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">АРТИКУЛ BREMBO 58913249</p>
                   <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">OEM Number M15A</p>
                   
                   <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mt-6 gap-4">
                     <span className="text-xs font-bold uppercase tracking-widest bg-black text-white px-4 py-1">КОЛ-ВО: 1</span>
                     <span className="text-3xl font-black italic">₽7400</span>
                   </div>
                </div>
             </div>

             {/* Item 3 */}
             <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8 py-8 border-b-2 border-black border-dashed">
                <div className="w-32 h-32 bg-white relative flex-shrink-0 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] p-4 group hover:bg-red-600 transition-colors duration-300">
                  <Image src="https://picsum.photos/seed/motobrake1/400/400" alt="GENERAL BREMBO DISK BRAKE" fill className="object-contain mix-blend-multiply group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="flex flex-col flex-1 w-full text-center sm:text-left">
                   <h4 className="font-black text-xl md:text-2xl tracking-tighter uppercase mb-4 leading-none">GENERAL BREMBO DISK BRAKE</h4>
                   <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">АРТИКУЛ BREMBO 46343050</p>
                   <p className="text-[10px] font-bold tracking-widest text-gray-500 uppercase">OEM Number M671589A</p>
                   
                   <div className="flex flex-col sm:flex-row justify-between items-center sm:items-end mt-6 gap-4">
                     <span className="text-xs font-bold uppercase tracking-widest bg-black text-white px-4 py-1">КОЛ-ВО: 1</span>
                     <span className="text-3xl font-black italic">₽9000</span>
                   </div>
                </div>
             </div>

             <button className="w-full border-4 border-black hover:bg-black hover:text-white transition-colors text-black font-bold uppercase tracking-widest py-6 mt-12 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-2 hover:translate-y-2 active:shadow-none bg-white">
               ОФОРМИТЬ ВОЗВРАТ
             </button>

          </div>
        </div>
      </div>
    </main>
  );
}
