import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, X, Plus, Minus, Trash2, Menu } from 'lucide-react'; // Tambah icon Menu
import { useShop, type CartItem } from '../context/shopContext';
import { formatRupiah, cn } from '../lib/utils'; // Pastikan cn diimport
import { ReceiptModal } from './ReceiptModal';

// --- BAGIAN NAVBAR UTAMA ---
export const Navbar = () => {
  const { cart, setIsCartOpen } = useShop();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // State buat menu HP
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Link navigasi (biar rapi)
  const navLinks = [
    { label: "COLLECTIONS", href: "/" },
    { label: "ARCHIVE", href: "/wishlist" }, // Anggap wishlist itu archive
  ];

  return (
    <>
      {/* Floating Navbar */}
      <nav className="fixed top-4 left-0 right-0 z-40 flex justify-center px-4 md:px-0">
        <div className="bg-zinc-900/90 backdrop-blur-xl border border-zinc-800 rounded-full pl-6 pr-2 py-2 md:px-8 md:py-4 flex items-center justify-between shadow-2xl w-full max-w-[90%] md:max-w-5xl transition-all duration-300">
          
          {/* 1. Mobile Menu Button (Kiri) - Hanya muncul di HP */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden text-white p-2"
          >
            <Menu size={24} />
          </button>

          {/* 2. Logo (Tengah di HP, Kiri di PC) */}
          <Link to="/" className="text-xl md:text-2xl font-black tracking-tighter text-white italic absolute left-1/2 -translate-x-1/2 md:static md:translate-x-0 md:mr-auto">
            URB<span className="text-neon">A</span>N.
          </Link>

          {/* 3. Desktop Menu Links (Tengah) - Hidden di HP */}
          <div className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navLinks.map((link) => (
                <Link 
                    key={link.label} 
                    to={link.href} 
                    className="text-xs font-bold tracking-widest text-zinc-400 hover:text-white transition-colors"
                >
                    {link.label}
                </Link>
            ))}
          </div>
          
          {/* 4. Cart Button (Kanan) */}
          <button 
            onClick={() => setIsCartOpen(true)} 
            className="relative p-3 bg-zinc-800 md:bg-white/5 rounded-full hover:bg-neon hover:text-black transition-all group"
          >
            <ShoppingBag size={20} className="text-white group-hover:text-black transition-colors" />
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-neon text-black border-2 border-zinc-900 text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </nav>

      {/* --- MOBILE MENU OVERLAY (Full Screen) --- */}
      <div className={cn(
        "fixed inset-0 z-45 bg-zinc-950 flex flex-col justify-center items-center transition-all duration-500 md:hidden",
        isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      )}>
        {/* Tombol Close */}
        <button 
            onClick={() => setIsMobileMenuOpen(false)}
            className="absolute top-8 right-8 text-zinc-500 hover:text-white"
        >
            <X size={32} />
        </button>

        {/* Menu Links Besar */}
        <div className="flex flex-col gap-8 text-center">
            {navLinks.map((link) => (
                <Link 
                    key={link.label} 
                    to={link.href}
                    onClick={() => setIsMobileMenuOpen(false)} // Tutup pas diklik
                    className="text-4xl font-black text-white hover:text-neonrcase tracking-tighter"
                >
                    {link.label}
                </Link>
            ))}
        </div>
        
        <div className="absolute bottom-10 text-zinc-600 text-xs uppercase tracking-widest">
            © 2026 Urban Studios
        </div>
      </div>
    </>
  );
};

// --- BAGIAN CART DRAWER (Tetap sama, cuma style mobile diperbaiki) ---
export const CartDrawer = () => {
  const { isCartOpen, setIsCartOpen, cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useShop();
  const [showReceipt, setShowReceipt] = useState(false);
  const [lastOrderItems, setLastOrderItems] = useState<CartItem[]>([]);
  const [lastOrderTotal, setLastOrderTotal] = useState(0);

  const handleCheckout = () => {
    setLastOrderItems([...cart]);
    setLastOrderTotal(cartTotal);
    clearCart();
    setIsCartOpen(false);
    setShowReceipt(true);
  };

  return (
    <>
      <ReceiptModal isOpen={showReceipt} onClose={() => setShowReceipt(false)} items={lastOrderItems} total={lastOrderTotal} />

      <div className={cn("fixed inset-0 z-50 flex justify-end transition-opacity duration-300", isCartOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none")}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsCartOpen(false)} />
        
        {/* Responsive Drawer Width: w-full di HP, max-w-md di PC */}
        <div className={cn("relative bg-zinc-950 w-full md:max-w-md h-full shadow-2xl border-l border-zinc-800 flex flex-col transition-transform duration-300", isCartOpen ? "translate-x-0" : "translate-x-full")}>
            <div className="p-6 border-b border-zinc-800 flex justify-between items-center pt-safe-top"> {/* pt-safe-top buat iPhone notch */}
              <h2 className="text-xl font-bold uppercase tracking-wider text-white">Cart <span className="text-neon">({cart.length})</span></h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2"><X className="text-white" /></button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 md:space-y-6">
                {cart.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-zinc-500">
                        <ShoppingBag size={48} className="opacity-20 mb-4" />
                        <p>Cart is empty.</p>
                    </div>
                ) : (
                    cart.map((item, idx) => (
                        <div key={`${item.id}-${idx}`} className="flex gap-4">
                           <div className="w-20 h-24 md:w-24 md:h-28 rounded-lg overflow-hidden shrink-0 bg-zinc-900">
                               <img src={item.images[0]} className="w-full h-full object-cover" />
                           </div>
                           <div className="flex-1 min-w-0"> {/* min-w-0 biar text truncate jalan */}
                               <h4 className="font-bold text-white truncate">{item.name}</h4>
                               <p className="text-xs text-zinc-400 mb-2">{item.selectedSize} / {item.selectedColor}</p>
                               <div className="flex justify-between items-center">
                                   <p className="text-neon text-sm font-mono">{formatRupiah(item.price)}</p>
                                   <div className="flex items-center gap-2 bg-zinc-900 rounded px-2 py-1">
                                       <button onClick={() => updateQuantity(item.id, item.selectedSize, -1)}><Minus size={14}/></button>
                                       <span className="text-xs w-4 text-center font-bold">{item.quantity}</span>
                                       <button onClick={() => updateQuantity(item.id, item.selectedSize, 1)}><Plus size={14}/></button>
                                   </div>
                               </div>
                           </div>
                           <button onClick={() => removeFromCart(item.id, item.selectedSize)} className="text-zinc-600 hover:text-red-500 self-start p-1"><Trash2 size={18}/></button>
                        </div>
                    ))
                )}
            </div>

            {cart.length > 0 && (
                <div className="p-6 border-t border-zinc-800 bg-zinc-900 pb-safe-bottom">
                    <div className="flex justify-between items-end mb-4">
                        <span className="text-zinc-400 text-sm">Total</span>
                        <span className="text-2xl font-black text-white">{formatRupiah(cartTotal)}</span>
                    </div>
                    <button onClick={handleCheckout} className="w-full bg-neon text-black py-4 rounded-xl font-bold uppercase tracking-widest hover:bg-[#b3e600] active:scale-95 transition-all">
                        Checkout
                    </button>
                </div>
            )}
        </div>
      </div>
    </>
  );
};