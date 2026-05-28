import { useNavigate } from 'react-router';
import { Minus, Plus, Trash2 } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppScreen, PageHeader, SectionTitle } from '../components/AppScaffold';

export function CartPage() {
  const navigate = useNavigate();
  const { cart, updateCartItemQuantity, removeFromCart } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal > 0 ? 5 : 0;
  const total = subtotal + deliveryFee;

  if (cart.length === 0) {
    return (
      <AppScreen>
        <PageHeader title="Sacola" subtitle="Seus itens aparecem aqui" onBack={() => navigate('/home')} />
        <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 text-center">
          <div className="mb-5 flex h-24 w-24 items-center justify-center rounded-full bg-[rgba(215,111,56,0.15)] text-6xl">🛒</div>
          <h2 className="text-2xl font-semibold text-[#5f341c]">Sua sacola está vazia</h2>
          <p className="mt-2 max-w-[280px] text-sm leading-6 text-[#7e5d49]">Adicione pratos do nosso cardápio e monte um pedido cheio de sabor regional.</p>
          <Button onClick={() => navigate('/locations')} className="mt-6 h-12 px-6">Ver Cardápio</Button>
        </div>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <PageHeader title="Sacola" subtitle="Revise seus itens antes de finalizar" onBack={() => navigate(-1)} />

      <div className="flex-1 px-4 pb-40 pt-5">
        <SectionTitle eyebrow="Quase lá" title="Seu pedido" subtitle="Ajuste quantidades e confira o valor total." />

        <div className="space-y-4">
          {cart.map((item, index) => (
            <div key={item.id} className="nordeste-card p-4">
              <div className="mb-4 flex gap-3">
                <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-[20px]">
                  <ImageWithFallback src={item.image} alt={item.name} className="h-full w-full object-cover" />
                  <div className={`absolute inset-x-0 bottom-0 h-2 ${index % 2 === 0 ? 'bg-[linear-gradient(90deg,#d76f38,#f0b24d)]' : 'bg-[linear-gradient(90deg,#3f7a56,#71aa78)]'}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-lg font-semibold text-[#5f341c]">{item.name}</h3>
                      <p className="mt-1 text-sm text-[#7e5d49]">R$ {item.price.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="rounded-xl bg-[#fff0ed] p-2 text-[#cf5d36] transition hover:bg-[#ffe4dd]">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <button onClick={() => updateCartItemQuantity(item.id, item.quantity - 1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f8e6cf] text-[#8b5638]">
                    <Minus size={16} />
                  </button>
                  <span className="min-w-7 text-center text-base font-semibold text-[#5f341c]">{item.quantity}</span>
                  <button onClick={() => updateCartItemQuantity(item.id, item.quantity + 1)} className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#d76f38_0%,#e39a42_100%)] text-white shadow-sm">
                    <Plus size={16} />
                  </button>
                </div>
                <span className="nordeste-price text-lg">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-[393px] px-4 pb-4 pt-2">
        <div className="nordeste-card rounded-[28px] p-5">
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-[#7e5d49]"><span>Subtotal</span><span>R$ {subtotal.toFixed(2).replace('.', ',')}</span></div>
            <div className="flex justify-between text-[#7e5d49]"><span>Taxa de entrega</span><span>R$ {deliveryFee.toFixed(2).replace('.', ',')}</span></div>
            <div className="nordeste-divider my-2" />
            <div className="flex justify-between text-base font-semibold text-[#5f341c]"><span>Total</span><span className="nordeste-price text-xl">R$ {total.toFixed(2).replace('.', ',')}</span></div>
          </div>
          <Button onClick={() => navigate('/checkout')} className="mt-4 h-12 w-full text-base">Finalizar Pedido</Button>
        </div>
      </div>
    </AppScreen>
  );
}
