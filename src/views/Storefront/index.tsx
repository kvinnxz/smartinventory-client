import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getProducts, type Product } from '../../services/productService';
import { getCategories, type Category } from '../../services/catalogService';
import {
  Sparkles,
  Search,
  X,
  ShieldCheck,
  Tag,
  Flame,
  Sun,
  Moon,
  MessageCircleMore,
  Bot
} from 'lucide-react';
import ChatbotView from '../Chatbot';
import { getProductSpecs } from '../../utils/productUtils';

interface StorefrontProps {
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

const StorefrontView: React.FC<StorefrontProps> = ({ theme, toggleTheme }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Product Detail Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');
  const [selectedColor, setSelectedColor] = useState<string>('Negro');

  // Floating Chatbot State
  const [openChat, setOpenChat] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [prodsData, catsData] = await Promise.all([
          getProducts(),
          getCategories()
        ]);
        setProducts(prodsData.filter(p => p.isActive !== false));
        setCategories(catsData);
      } catch (err) {
        console.error('Error al cargar catálogo en tienda:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleOpenModal = (prod: Product) => {
    setSelectedProduct(prod);
    const specs = getProductSpecs(prod, prod.imageUrl);
    setSelectedSize(specs.sizes[0] || 'M');
    setSelectedColor(specs.colors[0] || 'Negro');
  };

  const handleBuyWithChatbot = () => {
    setSelectedProduct(null);
    setOpenChat(true);
  };

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'ALL' || p.categoryId === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0b0f19] text-slate-800 dark:text-slate-100 transition-colors duration-300">
      
      {/* Navbar de Cliente */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-[#161b26]/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 flex items-center justify-center text-white shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform">
              <Sparkles size={20} />
            </div>
            <div className="leading-none">
              <span className="block font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-lg sm:text-xl">
                No Es Shein,
              </span>
              <span className="block font-black tracking-tighter uppercase text-slate-900 dark:text-white text-xs sm:text-sm">
                Pero Casi
              </span>
            </div>
          </Link>

          {/* Buscador central en Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-8 relative items-center">
            <Search size={18} className="absolute left-3.5 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar vestidos, baby tees, chaquetas, tenis..."
              className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/60 dark:bg-slate-900/60 text-slate-900 dark:text-slate-100 text-xs placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-amber-400 transition"
            />
          </div>

          {/* Acciones Derecha */}
          <div className="flex items-center gap-3">
            {toggleTheme && (
              <button
                onClick={toggleTheme}
                className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer transition"
                aria-label="Alternar tema"
              >
                {theme === 'dark' ? <Sun size={18} className="text-amber-400" /> : <Moon size={18} className="text-slate-600" />}
              </button>
            )}

            <button
              onClick={() => setOpenChat(true)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-extrabold text-xs shadow-md shadow-orange-500/25 hover:scale-105 active:scale-95 transition-all cursor-pointer"
            >
              <Bot size={18} />
              <span className="hidden sm:inline">Comprar con Asistente IA</span>
            </button>

            {/* Acceso Staff / Admin */}
            <Link
              to="/login"
              className="p-2.5 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs font-bold transition hover:bg-slate-100 dark:hover:bg-slate-800"
              title="Acceso Personal / Empleados"
            >
              <ShieldCheck size={20} />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Banner del Drop */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-500/10 via-rose-500/5 to-purple-500/10 py-12 px-4 sm:px-6 border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-4 text-center md:text-left max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 text-xs font-extrabold uppercase tracking-widest">
              <Flame size={14} className="text-orange-500 animate-bounce" />
              NUEVO VIRAL DROP 2026
            </div>
            <h1 className="text-3xl sm:text-5xl font-black tracking-tighter uppercase text-slate-900 dark:text-white leading-tight">
              Moda viral <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500">en tiempo real</span>
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
              Explora las prendas del catálogo y realiza tus pedidos mediante el Asistente Virtual Inteligente integrado con nuestro inventario en tiempo real.
            </p>
            <div className="pt-2">
              <button
                onClick={() => setOpenChat(true)}
                className="px-6 py-3.5 rounded-2xl bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-black text-xs hover:scale-105 transition shadow-lg cursor-pointer inline-flex items-center gap-2"
              >
                <Bot size={18} className="text-amber-400" />
                <span>Hablar con el Asistente de Compras</span>
              </button>
            </div>
          </div>

          <div className="relative w-full max-w-sm">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/20 dark:border-slate-800/50 group">
              <img
                src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
                alt="Moda Drop"
                className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] font-black uppercase text-amber-400 tracking-widest">Atención con IA</span>
                <h3 className="font-extrabold text-lg">Catálogo Directo de Fábrica</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Buscador Móvil + Filtros de Categorías */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        
        {/* Buscador móvil */}
        <div className="md:hidden relative">
          <Search size={18} className="absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar prendas..."
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
        </div>

        {/* Categorías (Pills) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            Todas las prendas
          </button>
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-extrabold whitespace-nowrap transition cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Grid de Productos */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
              <div key={n} className="h-80 rounded-3xl bg-slate-200 dark:bg-slate-800/50 animate-pulse" />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20 space-y-3">
            <Tag size={40} className="mx-auto text-slate-400" />
            <h3 className="font-extrabold text-lg text-slate-700 dark:text-slate-300">No encontramos prendas en esta búsqueda</h3>
            <p className="text-xs text-slate-400">Prueba filtrando por otra categoría o palabra clave.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map(prod => {
              const specs = getProductSpecs(prod, prod.imageUrl);
              return (
                <div
                  key={prod.id}
                  onClick={() => handleOpenModal(prod)}
                  className="group relative bg-white dark:bg-[#161b26] rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    {/* Imagen de Prenda HD */}
                    <div className="relative h-64 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900">
                      <img
                        src={specs.image}
                        alt={prod.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1 rounded-full text-[10px] font-black text-amber-400 border border-white/10">
                        {prod.categoryName || 'Moda'}
                      </div>
                    </div>

                    {/* Info Prenda */}
                    <div className="mt-4 space-y-1">
                      <h3 className="font-extrabold text-sm text-slate-900 dark:text-white line-clamp-1 group-hover:text-amber-500 transition-colors">
                        {prod.name}
                      </h3>
                      <p className="text-xs text-slate-400 line-clamp-1">{prod.description || 'Prenda exclusiva del nuevo viral drop.'}</p>
                    </div>
                  </div>

                  {/* Precio y Acción */}
                  <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="block text-[9px] uppercase font-bold text-slate-400">Precio</span>
                      <span className="font-black text-sm text-amber-500">${prod.price.toLocaleString('es-CO')} COP</span>
                    </div>

                    <button
                      onClick={e => {
                        e.stopPropagation();
                        handleOpenModal(prod);
                      }}
                      className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-amber-500 hover:text-white transition cursor-pointer"
                      title="Ver Detalles"
                    >
                      <Bot size={18} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Modal de Detalle de Prenda */}
      {selectedProduct && (() => {
        const specs = getProductSpecs(selectedProduct, selectedProduct.imageUrl);
        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
            <div className="relative bg-white dark:bg-[#161b26] rounded-3xl p-6 shadow-2xl w-full max-w-lg border border-slate-200 dark:border-slate-800 space-y-6 animate-fade-in text-slate-800 dark:text-slate-100">
              
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="flex flex-col sm:flex-row gap-6">
                <img
                  src={specs.image}
                  alt={selectedProduct.name}
                  className="h-56 w-full sm:w-48 object-cover rounded-2xl border border-slate-200 dark:border-slate-800"
                />

                <div className="flex-1 space-y-3">
                  <div>
                    <span className="text-[10px] font-black uppercase text-amber-500 bg-amber-500/10 px-2.5 py-0.5 rounded-full border border-amber-500/20">
                      {selectedProduct.categoryName || 'Catálogo'}
                    </span>
                    <h3 className="font-black text-lg text-slate-900 dark:text-white mt-1">{selectedProduct.name}</h3>
                    <p className="text-xs text-slate-400 mt-1">{selectedProduct.description || 'Prenda de moda viral con alta demanda.'}</p>
                  </div>

                  <div className="text-xl font-black text-amber-500">
                    ${selectedProduct.price.toLocaleString('es-CO')} COP
                  </div>

                  {/* Tallas */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Tallas Disponibles:</label>
                    <div className="flex flex-wrap gap-1.5">
                      {specs.sizes.map(s => (
                        <button
                          key={s}
                          onClick={() => setSelectedSize(s)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                            selectedSize === s
                              ? 'bg-amber-500 text-white'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Colores */}
                  <div className="space-y-1">
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Colores Disponibles:</label>
                    <div className="flex flex-wrap gap-1.5">
                      {specs.colors.map(c => (
                        <button
                          key={c}
                          onClick={() => setSelectedColor(c)}
                          className={`px-3 py-1 rounded-xl text-xs font-bold transition cursor-pointer ${
                            selectedColor === c
                              ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                              : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Botón Comprar por Chatbot */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <button
                  onClick={handleBuyWithChatbot}
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-white font-black text-sm shadow-lg shadow-orange-500/20 hover:scale-[1.02] active:scale-95 transition cursor-pointer"
                >
                  <Bot size={20} />
                  <span>Comprar con Asistente Virtual IA</span>
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Chatbot Flotante de Asistente IA */}
      <>
        {openChat && <ChatbotView compact onClose={() => setOpenChat(false)} />}
        <button
          onClick={() => setOpenChat(!openChat)}
          className="fixed bottom-6 right-4 z-40 flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/50 bg-gradient-to-br from-amber-400 via-orange-500 to-rose-500 text-white shadow-xl transition-transform duration-300 hover:scale-105 active:scale-95 md:bottom-8 md:right-6 cursor-pointer"
          aria-label="Asistente de IA"
        >
          {openChat ? <X size={22} /> : <MessageCircleMore size={22} />}
        </button>
      </>

      {/* Footer Público */}
      <footer className="bg-white dark:bg-[#161b26] border-t border-slate-200 dark:border-slate-800 py-8 px-4 sm:px-6 text-center space-y-3">
        <div className="flex items-center justify-center gap-2">
          <Sparkles className="text-amber-500" size={18} />
          <span className="font-extrabold text-sm uppercase text-slate-800 dark:text-slate-200">No Es Shein, Pero Casi</span>
        </div>
        <p className="text-xs text-slate-400">Moda viral, entregas inmediatas y atención personalizada con Inteligencia Artificial.</p>
        <div className="pt-2">
          <Link to="/login" className="text-[11px] text-amber-500 hover:underline font-bold">
            🔒 Acceso Personal / Administración del Sistema
          </Link>
        </div>
      </footer>
    </div>
  );
};

export default StorefrontView;
