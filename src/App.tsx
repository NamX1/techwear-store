import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ShopProvider } from './context/shopContext';
import { Navbar, CartDrawer } from './components/Navbar';
import { Home } from './pages/Home';
import { Wishlist } from './pages/wishlist'; // Import Halaman Wishlist

function App() {
  return (
    <ShopProvider>
      <BrowserRouter>
        <div className="bg-zinc-950 min-h-screen text-white font-sans selection:bg-neon selection:text-black">
          <Navbar />
          <CartDrawer />
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/wishlist" element={<Wishlist />} /> {/* Route Baru */}
          </Routes>
        </div>
      </BrowserRouter>
    </ShopProvider>
  );
}

export default App;