import React, { useEffect, useState } from 'react';
import type { CartItem } from '../context/shopContext';
import { formatRupiah } from '../lib/utils';
import { CheckCircle, X, Printer } from 'lucide-react';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  total: number;
}

export const ReceiptModal: React.FC<ReceiptModalProps> = ({ isOpen, onClose, items, total }) => {
  const [orderId, setOrderId] = useState('');
  const [date, setDate] = useState('');

  useEffect(() => {
    if (isOpen) {
      const randomId = 'ORD-' + Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
      const now = new Date().toLocaleString('id-ID', { 
        day: 'numeric', month: 'short', year: 'numeric', 
        hour: '2-digit', minute: '2-digit' 
      });
      setOrderId(randomId);
      setDate(now);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    // Container Utama: Fixed, Full Screen, Z-Index Paling Tinggi
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4">
      
      {/* Backdrop Gelap (Klik buat tutup) */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity" onClick={onClose} />

      {/* Kertas Struk */}
      {/* Fix: w-full max-w-sm memastikan di PC dia lebarnya pas (seperti struk), gak melar */}
      <div className="relative w-full max-w-sm bg-zinc-50 text-zinc-900 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 rounded-sm">
        
        {/* Hiasan Gerigi Kertas Atas */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-[linear-gradient(45deg,transparent_25%,rgba(0,0,0,0.1)_25%,rgba(0,0,0,0.1)_50%,transparent_50%,transparent_75%,rgba(0,0,0,0.1)_75%,rgba(0,0,0,0.1)_100%)] bg-size-[10px_10px]" />

        <div className="p-6 md:p-8 font-mono text-sm leading-relaxed">
          
          {/* Header */}
          <div className="text-center mb-6">
            <div className="flex justify-center mb-3">
                <CheckCircle size={40} className="text-black fill-neon" />
            </div>
            <h2 className="text-2xl font-black uppercase tracking-tighter mb-1">NAMX1 STORE</h2>
            <p className="text-[10px] text-zinc-500 uppercase tracking-widest">Official Receipt</p>
          </div>

          {/* Details */}
          <div className="border-b-2 border-dashed border-zinc-300 pb-4 mb-4 text-xs space-y-1">
            <div className="flex justify-between"><span>DATE</span> <span className="font-bold">{date}</span></div>
            <div className="flex justify-between"><span>ORDER</span> <span className="font-bold">{orderId}</span></div>
          </div>

          {/* Items */}
          <div className="space-y-3 mb-6 min-h-25">
            {items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start text-xs md:text-sm">
                <div className="flex-1 pr-2">
                  <p className="font-bold uppercase truncate w-32 md:w-40">{item.name}</p>
                  <p className="text-zinc-500">{item.selectedSize} x {item.quantity}</p>
                </div>
                <div className="text-right font-medium">
                  {formatRupiah(item.price * item.quantity)}
                </div>
              </div>
            ))}
          </div>

          {/* Total */}
          <div className="border-t-2 border-dashed border-zinc-900 pt-4 space-y-1">
            <div className="flex justify-between text-xl font-black">
              <span>TOTAL</span>
              <span>{formatRupiah(total)}</span>
            </div>
            <p className="text-[10px] text-zinc-400 text-center mt-4">TAX INCLUDED • NON-REFUNDABLE</p>
          </div>
          
          {/* Barcode Mock */}
          <div className="mt-6 flex justify-center opacity-40">
            <div className="h-8 w-48 bg-repeat-x" style={{backgroundImage: 'linear-gradient(90deg, #000 0%, #000 50%, transparent 50%)', backgroundSize: '4px 100%'}}></div>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex border-t border-zinc-200">
            <button onClick={() => window.print()} className="flex-1 py-4 bg-zinc-100 hover:bg-zinc-200 text-xs font-bold uppercase flex items-center justify-center gap-2 transition-colors">
                <Printer size={16} /> Print
            </button>
            <button onClick={onClose} className="flex-1 py-4 bg-black text-white hover:bg-zinc-800 text-xs font-bold uppercase flex items-center justify-center gap-2 transition-colors">
                <X size={16} /> Close
            </button>
        </div>
      </div>
    </div>
  );
};