import Image from 'next/image';
import { products } from '@/lib/data';
import { notFound } from 'next/navigation';

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const product = products.find(p => p.id === resolvedParams.id);
  if (!product) notFound();

  return (
    <main className="max-w-[1400px] mx-auto px-6 py-16">
      <div className="flex flex-col md:flex-row gap-12 lg:gap-24 items-start border-t-8 border-black pt-16 mt-8">
        {/* Left: Image */}
        <div className="w-full md:w-[500px] lg:w-[600px] flex-shrink-0 relative bg-white border-4 border-black aspect-square flex items-center justify-center p-12 shadow-[16px_16px_0px_0px_rgba(0,0,0,1)] hover:bg-red-600 transition-colors duration-500 group">
          <div className="absolute top-6 left-6 text-white font-black text-xs uppercase tracking-[0.2em] border-2 border-black px-4 py-2 bg-red-600 z-10 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">В НАЛИЧИИ</div>
          <Image src={product.image} alt={product.name} fill className="object-contain p-16 mix-blend-multiply group-hover:scale-110 transition-transform duration-700" />
        </div>

        {/* Right: Info */}
        <div className="flex-1 flex flex-col pt-2">
          <p className="text-[10px] font-bold text-gray-500 mb-6 uppercase tracking-[0.3em]">АРТИКУЛ: {product.sku}</p>
          <h1 className="text-5xl md:text-7xl font-black tracking-[-0.03em] mb-6 uppercase italic leading-[0.85] text-black">{product.name}</h1>
          <p className="text-5xl font-black mb-10 italic">₽{product.price}</p>
          
          <p className="text-gray-800 text-sm leading-relaxed font-bold italic mb-12 max-w-xl">
            {product.description}
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 border-b-4 border-black pb-12">
            <div className="flex items-center border-[3px] border-black text-lg sm:h-[64px] bg-white font-black overflow-hidden shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] z-10">
              <button className="px-6 h-full hover:bg-red-600 hover:text-white transition bg-white border-r-[3px] border-black flex items-center justify-center text-xl">−</button>
              <span className="px-6 font-black min-w-[4rem] text-center bg-white">1</span>
              <button className="px-6 h-full hover:bg-red-600 hover:text-white transition bg-white border-l-[3px] border-black flex items-center justify-center text-xl">+</button>
            </div>
            
            <button className="bg-red-600 hover:bg-black hover:text-white text-white px-12 text-sm font-black uppercase tracking-widest transition-all w-full sm:w-auto sm:h-[64px] py-4 sm:py-0 border-[3px] border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] active:shadow-none active:translate-x-[4px] active:translate-y-[4px] flex-1">
              В КОРЗИНУ <span className="ml-2">→</span>
            </button>
          </div>

          <div className="mt-12 flex flex-col text-xs font-bold uppercase tracking-widest border-t-4 border-black bg-white">
            <div className="grid grid-cols-1 sm:grid-cols-3 py-6 px-6 border-b-[3px] border-black items-start gap-4">
              <span className="text-gray-500 col-span-1 border-b-2 sm:border-0 border-black pb-2 sm:pb-0 italic">Совместимость:</span>
              <div className="sm:col-span-2 flex flex-col gap-2">
                {product.compatibility.map((c, i) => (
                  <span key={i} className="text-black bg-gray-100 border border-black px-3 py-1 w-fit shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">{c}</span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 py-6 px-6 border-b-[3px] border-black gap-4 items-center">
              <span className="text-gray-500 col-span-1 italic">OEM Номер:</span>
              <span className="text-black sm:col-span-2">{product.oem}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 py-6 px-6 border-b-[3px] border-black gap-4 items-center">
              <span className="text-gray-500 col-span-1 italic">Доставка:</span>
              <span className="text-black sm:col-span-2">{product.delivery}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 py-6 px-6 gap-4 items-center">
              <span className="text-gray-500 col-span-1 italic">Оплата:</span>
              <span className="text-black sm:col-span-2 whitespace-pre-wrap">{product.payment}</span>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
