import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useShop } from '../context/shopContext';
import { Star, ArrowLeft, ShoppingBag, ShieldCheck } from 'lucide-react';
import { formatRupiah, cn } from '../lib/utils';

export const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const { addToCart } = useShop();

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [mainImage, setMainImage] = useState(product?.images[0]);

  // Reset state kalau pindah produk
  useEffect(() => {
    if (product) {
      setMainImage(product.images[0]);
      setSelectedSize('');
      setSelectedColor('');
    }
  }, [product]);

  if (!product) return (
    <div className="min-h-screen pt-32 flex flex-col items-center justify-center text-zinc-500">
        <h1 className="text-2xl font-bold text-white mb-4">PRODUCT NOT FOUND</h1>
        <Link to="/" className="text-[#ccff00] hover:underline">Return to Home</Link>
    </div>
  );

  return (
    <div className="min-h-screen bg-zinc-950 pt-32 pb-24 px-4 md:px-8 max-w-350 mx-auto">
      
      {/* Back Button */}
      <Link to="/" className="inline-flex items-center gap-2 text-zinc-500 hover:text-white mb-8 text-xs font-bold uppercase tracking-widest transition-colors">
        <ArrowLeft size={16} /> Back to Collection
      </Link>

      <div className="grid md:grid-cols-12 gap-8 lg:gap-16">
        
        {/* --- GALLERY SECTION (Left Side - Span 7) --- */}
        <div className="md:col-span-7 space-y-4">
          {/* Main Image */}
          <div className="aspect-3/4 md:aspect-4/5 bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-800 relative group">
            <img 
                src={mainImage} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
            />
            {/* New Badge */}
            {product.isNew && (
                <div className="absolute top-6 left-6 px-3 py-1 bg-neon text-black text-xs font-bold uppercase tracking-wider rounded-sm">
                    New Drop
                </div>
            )}
          </div>

          {/* Thumbnails */}
          <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setMainImage(img)} 
                className={cn(
                    "w-20 h-20 md:w-24 md:h-24 rounded-xl overflow-hidden border-2 shrink-0 transition-all",
                    mainImage === img ? "border-neon opacity-100" : "border-transparent opacity-50 hover:opacity-100"
                )}
              >
                <img src={img} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* --- INFO SECTION (Right Side - Span 5) --- */}
        <div className="md:col-span-5 flex flex-col pt-4">
          <div className="mb-8">
            <div className="flex items-center gap-4 mb-4">
                <span className="text-neon font-mono text-sm uppercase tracking-widest border border-neon/30 px-3 py-1 rounded-full bg-neon/10">
                    {product.category}
                </span>
                <div className="flex items-center gap-1 text-zinc-400 text-xs">
                    <Star size={14} className="fill-zinc-400" /> 4.9 (128 Reviews)
                </div>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter leading-[0.9] mb-4">
                {product.name}
            </h1>
            
            <p className="text-3xl font-mono font-medium text-white border-b border-zinc-800 pb-6">
                {formatRupiah(product.price)}
            </p>
          </div>

          {/* Description Dummy */}
          <p className="text-zinc-400 leading-relaxed mb-8 text-sm md:text-base">
            Engineered for durability and comfort in the urban environment. 
            Featuring premium materials and our signature cut. 
            Limited stock available for this season.
          </p>

          <div className="space-y-8 mb-10">
            {/* Color Selector */}
            <div>
              <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
                Select Color: <span className="text-white">{selectedColor || '-'}</span>
              </label>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                        "px-6 py-3 border rounded-xl text-sm font-bold uppercase transition-all",
                        selectedColor === color 
                            ? "bg-neon text-black border-neon shadow-[0_0_15px_rgba(204,255,0,0.3)]" 
                            : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white"
                    )}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div>
              <div className="flex justify-between mb-3">
                <label className="block text-xs font-bold text-zinc-500 uppercase tracking-widest">
                    Select Size: <span className="text-white">{selectedSize || '-'}</span>
                </label>
                <button className="text-xs underline text-zinc-500 hover:text-neon uppercase tracking-wider">Size Guide</button>
              </div>
              <div className="grid grid-cols-4 gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                        "py-4 border rounded-xl text-sm font-bold uppercase transition-all",
                        selectedSize === size 
                            ? "bg-white text-black border-white" 
                            : "bg-zinc-900 text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white"
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Button & Features */}
          <div className="mt-auto space-y-6">
            <button 
              className="w-full py-5 text-lg font-black uppercase tracking-widest rounded-2xl transition-all disabled:opacity-50 disabled:cursor-not-allowed bg-neon text-black hover:bg-[#b3e600] active:scale-95 shadow-[0_0_20px_rgba(204,255,0,0.2)]"
              disabled={!selectedSize || !selectedColor}
              onClick={() => addToCart(product, selectedSize, selectedColor)}
            >
              <div className="flex items-center justify-center gap-3">
                <ShoppingBag size={20} />
                {!selectedSize || !selectedColor ? 'Select Options' : 'Add to Cart'}
              </div>
            </button>

            <div className="grid grid-cols-2 gap-4 text-[10px] uppercase tracking-widest text-zinc-500">
                <div className="flex items-center gap-2 justify-center border border-zinc-800 py-3 rounded-lg">
                    <ShieldCheck size={14} /> Authentic Guarantee
                </div>
                <div className="flex items-center gap-2 justify-center border border-zinc-800 py-3 rounded-lg">
                    <span>⚡</span> Fast Shipping
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};