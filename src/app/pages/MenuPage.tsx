import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Plus, ShoppingBag } from 'lucide-react';
import { toast } from 'sonner';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { menuItems, locations } from '../data/mockData';
import { MenuItem } from '../context/AppContext';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppScreen, PageHeader, SectionTitle } from '../components/AppScaffold';

export function MenuPage() {
  const navigate = useNavigate();
  const { locationId } = useParams<{ locationId: string }>();
  const { addToCart, cart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');

  const location = locations.find((loc) => loc.id === locationId);
  const locationMenu = menuItems.filter((item) => item.locationId === locationId);
  const categories = ['Todos', ...Array.from(new Set(locationMenu.map((item) => item.category)))];
  const filteredMenu = selectedCategory === 'Todos' ? locationMenu : locationMenu.filter((item) => item.category === selectedCategory);

  const handleAddToCart = (item: MenuItem) => {
    addToCart(item);
    toast.success(`${item.name} adicionado à sacola!`, { duration: 2000 });
  };

  const cartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AppScreen className="pb-24">
      <PageHeader title={location?.name || 'Cardápio'} subtitle={location?.address} onBack={() => navigate('/locations')} />

      <div className="sticky top-0 z-20 px-4 pb-3 pt-4 backdrop-blur-sm">
        <div className="nordeste-soft-card px-4 py-4">
          <SectionTitle eyebrow="Cardápio" title="Sabores da casa" subtitle="Escolha seus favoritos e monte seu pedido com mais cor e sabor." />
          <div className="flex gap-2 overflow-x-auto pb-1">
            {categories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`whitespace-nowrap px-4 py-2 text-sm font-medium transition-all ${active ? 'nordeste-pill-active' : 'nordeste-pill'}`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 pb-32">
        <div className="space-y-4">
          {filteredMenu.map((item, index) => (
            <div key={item.id} className="nordeste-card overflow-hidden">
              <div className="flex gap-4 p-4">
                <div className="relative h-28 w-28 flex-shrink-0 overflow-hidden rounded-[20px] shadow-sm">
                  <ImageWithFallback src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  <div className={`absolute inset-x-0 bottom-0 h-2 ${index % 2 === 0 ? 'bg-[linear-gradient(90deg,#d76f38,#f0b24d)]' : 'bg-[linear-gradient(90deg,#3f7a56,#71aa78)]'}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="mb-2 flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold leading-6 text-[#5f341c]">{item.name}</h3>
                    <span className="nordeste-pill inline-flex px-3 py-1 text-[11px] font-semibold">{item.category}</span>
                  </div>
                  <p className="mb-3 line-clamp-2 text-sm leading-6 text-[#7e5d49]">{item.description}</p>
                  <div className="flex items-center justify-between gap-3">
                    <span className="nordeste-price text-lg">R$ {item.price.toFixed(2).replace('.', ',')}</span>
                    <Button size="sm" onClick={() => handleAddToCart(item)} className="gap-1 px-4">
                      <Plus size={16} />
                      Adicionar
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {cartItemsCount > 0 && (
        <div className="fixed bottom-4 left-0 right-0 z-30 mx-auto max-w-[393px] px-4">
          <Button onClick={() => navigate('/cart')} variant="secondary" className="h-14 w-full text-base">
            <ShoppingBag className="mr-2" size={20} />
            Ver Sacola ({cartItemsCount})
          </Button>
        </div>
      )}
    </AppScreen>
  );
}
