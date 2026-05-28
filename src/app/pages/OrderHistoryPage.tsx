import { useNavigate } from 'react-router';
import { ArrowRight, Package } from 'lucide-react';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { AppScreen, PageHeader, SectionTitle } from '../components/AppScaffold';

export function OrderHistoryPage() {
  const navigate = useNavigate();
  const { orders } = useApp();

  const getStatusLabel = (status: string) => ({ preparing: 'Preparando', ready: 'Pronto', delivering: 'Em entrega', delivered: 'Entregue' }[status] || status);
  const getStatusClass = (status: string) =>
    status === 'preparing'
      ? 'bg-[#fff3df] text-[#d4912f]'
      : status === 'ready' || status === 'delivered'
      ? 'bg-[#e8f3ea] text-[#3f7a56]'
      : 'bg-[#ffe9e0] text-[#d76f38]';

  return (
    <AppScreen>
      <PageHeader title="Meus pedidos" subtitle="Acompanhe o histórico da sua experiência" onBack={() => navigate('/profile')} />

      <div className="flex-1 px-5 pb-10 pt-5">
        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 text-center">
            <div className="mb-4 flex h-24 w-24 items-center justify-center rounded-full bg-[rgba(215,111,56,0.15)] text-[#d76f38]"><Package size={46} /></div>
            <h2 className="text-2xl font-semibold text-[#5f341c]">Nenhum pedido ainda</h2>
            <p className="mt-2 max-w-[280px] text-sm leading-6 text-[#7e5d49]">Faça seu primeiro pedido e descubra pratos cheios de tradição, cor e sabor.</p>
            <Button onClick={() => navigate('/locations')} className="mt-6 h-12 px-6">Ver Cardápio</Button>
          </div>
        ) : (
          <section>
            <SectionTitle eyebrow="Histórico" title="Pedidos realizados" subtitle="Toque em um pedido para ver os detalhes." />
            <div className="space-y-4">
              {orders.map((order) => (
                <button key={order.id} onClick={() => navigate(`/order-tracking/${order.id}`)} className="nordeste-card w-full p-4 text-left transition-transform duration-150 hover:-translate-y-0.5">
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm text-[#7e5d49]">{format(order.createdAt, "d 'de' MMMM, yyyy 'às' HH:mm", { locale: ptBR })}</p>
                      <h3 className="mt-1 text-lg font-semibold text-[#5f341c]">{order.locationName}</h3>
                    </div>
                    <Badge className={`border-0 px-3 py-1 ${getStatusClass(order.status)}`}>{getStatusLabel(order.status)}</Badge>
                  </div>

                  <div className="mb-3 rounded-2xl bg-[#fff8ef] p-3 text-sm leading-6 text-[#6f4730]">
                    {order.items.slice(0, 2).map((item, index) => (
                      <span key={item.id}>
                        {item.quantity}x {item.name}
                        {index < Math.min(order.items.length - 1, 1) && ', '}
                      </span>
                    ))}
                    {order.items.length > 2 ? <span> e mais {order.items.length - 2} itens</span> : null}
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-[#7e5d49]">Total</p>
                      <p className="nordeste-price text-xl">R$ {order.total.toFixed(2).replace('.', ',')}</p>
                    </div>
                    <div className="text-sm font-medium text-[#d76f38] inline-flex items-center gap-1">Ver detalhes <ArrowRight size={16} /></div>
                  </div>

                  {order.pointsEarned > 0 ? <div className="mt-3 rounded-xl bg-[#fff3df] p-2 text-center text-sm font-medium text-[#d4912f]">⭐ +{order.pointsEarned} pontos ganhos</div> : null}
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </AppScreen>
  );
}
