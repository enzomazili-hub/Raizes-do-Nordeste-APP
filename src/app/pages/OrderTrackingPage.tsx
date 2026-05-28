import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { CheckCircle, Clock, Home, Truck } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { AppScreen, PageHeader, SectionTitle } from '../components/AppScaffold';

const statusSteps = [
  { id: 'preparing', label: 'Preparando', icon: Clock },
  { id: 'ready', label: 'Pronto', icon: CheckCircle },
  { id: 'delivering', label: 'Em entrega', icon: Truck },
  { id: 'delivered', label: 'Entregue', icon: Home },
] as const;

export function OrderTrackingPage() {
  const navigate = useNavigate();
  const { orderId } = useParams<{ orderId: string }>();
  const { orders } = useApp();
  const [currentStep, setCurrentStep] = useState(0);
  const order = orders.find((o) => o.id === orderId);

  useEffect(() => {
    if (!order) return;
    const stepIndex = statusSteps.findIndex((step) => step.id === order.status);
    setCurrentStep(stepIndex);
  }, [order]);

  if (!order) {
    return (
      <AppScreen className="items-center justify-center px-6 text-center">
        <p className="text-lg font-medium text-[#5f341c]">Pedido não encontrado</p>
        <Button onClick={() => navigate('/home')} className="mt-4">Voltar ao início</Button>
      </AppScreen>
    );
  }

  return (
    <AppScreen>
      <PageHeader title="Acompanhar pedido" subtitle={`Pedido ${order.id}`} onBack={() => navigate('/home')} />

      <div className="flex-1 px-5 pb-10 pt-5">
        <div className="nordeste-card mb-5 p-5 text-center">
          <p className="text-sm text-[#7e5d49]">Número do pedido</p>
          <p className="mt-1 text-2xl font-semibold text-[#5f341c]">{order.id}</p>
        </div>

        <div className="nordeste-card mb-5 p-5">
          <SectionTitle eyebrow="Status" title="Seu pedido está a caminho" />
          <div className="space-y-5">
            {statusSteps.map((step, index) => {
              const completed = index <= currentStep;
              const current = index === currentStep;
              const Icon = step.icon;
              return (
                <div key={step.id} className="flex items-start gap-4">
                  <div className="relative flex flex-col items-center">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-full ${completed ? 'bg-[linear-gradient(135deg,#d76f38_0%,#e39a42_100%)] text-white' : 'bg-[#efe1d1] text-[#b2927f]'}`}>
                      <Icon size={22} />
                    </div>
                    {index < statusSteps.length - 1 ? <div className={`mt-2 h-12 w-1 rounded-full ${completed ? 'bg-[#d76f38]' : 'bg-[#eadccf]'}`} /> : null}
                  </div>
                  <div className="pt-2">
                    <h3 className={`font-semibold ${completed ? 'text-[#5f341c]' : 'text-[#b2927f]'}`}>{step.label}</h3>
                    {current ? <p className="mt-1 text-sm text-[#d76f38]">Em andamento...</p> : completed ? <p className="mt-1 text-sm text-[#3f7a56]">Concluído</p> : <p className="mt-1 text-sm text-[#b2927f]">Aguardando</p>}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="nordeste-card mb-5 p-5">
          <SectionTitle eyebrow="Detalhes" title="Resumo da entrega" />
          <div className="space-y-3 text-sm text-[#6f4730]">
            <div><p className="text-[#8b6a56]">Unidade</p><p className="font-medium text-[#5f341c]">{order.locationName}</p></div>
            <div><p className="text-[#8b6a56]">Endereço de entrega</p><p className="font-medium text-[#5f341c]">{order.deliveryAddress}</p></div>
            <div><p className="text-[#8b6a56]">Forma de pagamento</p><p className="font-medium text-[#5f341c]">{order.paymentMethod}</p></div>
            <div className="pt-2"><p className="text-[#8b6a56]">Total pago</p><p className="nordeste-price text-xl">R$ {order.total.toFixed(2).replace('.', ',')}</p></div>
          </div>
        </div>

        <div className="nordeste-card p-5">
          <SectionTitle eyebrow="Itens" title="Pedido realizado" />
          <div className="space-y-2">
            {order.items.map((item) => (
              <div key={item.id} className="flex items-center justify-between rounded-xl bg-[#fff8ef] px-3 py-3 text-sm">
                <span className="text-[#5f341c]">{item.quantity}x {item.name}</span>
                <span className="text-[#7e5d49]">R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}</span>
              </div>
            ))}
          </div>
        </div>

        {order.status === 'delivered' ? <Button onClick={() => navigate('/home')} className="mt-6 h-12 w-full text-base">Fazer Novo Pedido</Button> : null}
      </div>
    </AppScreen>
  );
}
