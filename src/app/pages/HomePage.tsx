import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import {
  Clock,
  Gift,
  MapPin,
  ShoppingBag,
  Sparkles,
  Star,
  UtensilsCrossed,
  User,
} from 'lucide-react';
import { promotions } from '../data/mockData';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppScreen, BottomNav, SectionTitle } from '../components/AppScaffold';

export function HomePage() {
  const navigate = useNavigate();
  const { user, cart, orders } = useApp();

  return (
    <AppScreen>
      <div className="nordeste-header relative overflow-hidden px-6 pb-6 pt-6 text-white">
        <div className="absolute inset-0 opacity-25">
          <div className="absolute -left-8 top-0 h-24 w-24 rounded-full border border-white/20" />
          <div className="absolute right-4 top-5 h-16 w-16 rounded-3xl bg-white/10" />
          <div className="absolute bottom-3 left-16 h-8 w-8 rotate-12 rounded-md bg-white/10" />
        </div>

        <div className="relative mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-white/80">Olá,</p>
            <h1 className="text-[1.9rem] font-semibold leading-tight text-white">{user?.name}</h1>
            <p className="mt-1 text-xs text-white/85">O sabor do Nordeste, do jeitinho que você gosta.</p>
          </div>

          <button
            onClick={() => navigate('/profile')}
            className="flex h-14 w-14 items-center justify-center rounded-[22px] border border-white/20 bg-white/15 shadow-lg backdrop-blur-sm"
          >
            <User className="text-white" size={28} />
          </button>
        </div>

        <div className="nordeste-highlight relative rounded-[28px] p-4 shadow-lg backdrop-blur-md">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#f0b24d_0%,#e17b38_100%)] shadow-md">
                <Star className="text-white" size={26} />
              </div>
              <div>
                <p className="text-sm text-white/80">Pontos de Fidelidade</p>
                <p className="text-3xl font-semibold text-white">{user?.loyaltyPoints || 0}</p>
              </div>
            </div>

            <Button onClick={() => navigate('/loyalty')} variant="secondary" size="sm" className="px-4">
              Resgatar
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 px-5 pb-28 pt-5">
        {orders.length > 0 && orders[0].status !== 'delivered' && (
          <div
            className="nordeste-card mb-6 cursor-pointer p-4"
            onClick={() => navigate(`/order-tracking/${orders[0].id}`)}
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#ffe7cc] text-[#d76f38]">
                <Clock size={22} />
              </div>
              <div>
                <p className="text-sm text-[#8b6a56]">Pedido em andamento</p>
                <h3 className="text-base font-semibold text-[#5f341c]">{orders[0].locationName}</h3>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <Badge className="nordeste-badge border-0 px-3 py-1">{orders[0].status === 'preparing' ? 'Preparando' : orders[0].status === 'ready' ? 'Pronto' : 'Em entrega'}</Badge>
              <span className="text-sm font-medium text-[#3f7a56]">Ver detalhes →</span>
            </div>
          </div>
        )}

        <section className="mb-8">
          <SectionTitle eyebrow="Casa em festa" title="Promoções da vez" subtitle="Ofertas especiais inspiradas no sabor e na alegria do Nordeste." />
          <div className="space-y-4">
            {promotions.map((promo) => (
              <div key={promo.id} className="nordeste-card overflow-hidden">
                <div className="relative h-44">
                  <ImageWithFallback src={promo.image} alt={promo.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />
                  <div className="absolute right-3 top-3 rounded-full bg-[linear-gradient(135deg,#d76f38_0%,#f0b24d_100%)] px-3 py-1 text-sm font-semibold text-white shadow-md">
                    -{promo.discount}%
                  </div>
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-center gap-2">
                    <Sparkles size={16} className="text-[#d76f38]" />
                    <h3 className="text-lg font-semibold text-[#5f341c]">{promo.title}</h3>
                  </div>
                  <p className="text-sm leading-6 text-[#7e5d49]">{promo.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <SectionTitle eyebrow="Explorar" title="Menu rápido" subtitle="Entre no clima do restaurante e acesse tudo mais rápido." />
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/locations')}
              className="nordeste-soft-card flex h-36 flex-col items-center justify-center gap-3 p-5 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#d76f38_0%,#f0b24d_100%)] text-white shadow-md">
                <UtensilsCrossed size={26} />
              </div>
              <div>
                <p className="font-semibold text-[#5f341c]">Ver Cardápio</p>
                <p className="mt-1 text-xs text-[#866552]">Pratos, bebidas e delícias regionais</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/orders')}
              className="nordeste-soft-card flex h-36 flex-col items-center justify-center gap-3 p-5 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#3f7a56_0%,#67a06d_100%)] text-white shadow-md">
                <Clock size={26} />
              </div>
              <div>
                <p className="font-semibold text-[#5f341c]">Meus Pedidos</p>
                <p className="mt-1 text-xs text-[#866552]">Acompanhe seu histórico e entregas</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/locations')}
              className="nordeste-soft-card flex h-36 flex-col items-center justify-center gap-3 p-5 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#f0b24d_0%,#d76f38_100%)] text-white shadow-md">
                <MapPin size={26} />
              </div>
              <div>
                <p className="font-semibold text-[#5f341c]">Unidades</p>
                <p className="mt-1 text-xs text-[#866552]">Escolha a unidade mais próxima</p>
              </div>
            </button>

            <button
              onClick={() => navigate('/loyalty')}
              className="nordeste-soft-card flex h-36 flex-col items-center justify-center gap-3 p-5 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-[20px] bg-[linear-gradient(135deg,#d76f38_0%,#b7492f_100%)] text-white shadow-md">
                <Gift size={26} />
              </div>
              <div>
                <p className="font-semibold text-[#5f341c]">Fidelidade</p>
                <p className="mt-1 text-xs text-[#866552]">Acumule pontos e resgate prêmios</p>
              </div>
            </button>
          </div>
        </section>
      </div>

      <BottomNav current="home" />
    </AppScreen>
  );
}
