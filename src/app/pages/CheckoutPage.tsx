import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { Banknote, CreditCard, Loader2, MapPin, ShieldCheck, Smartphone, Star } from 'lucide-react';
import { toast } from 'sonner';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { locations } from '../data/mockData';
import { AppScreen, PageHeader, SectionTitle } from '../components/AppScaffold';

export function CheckoutPage() {
  const navigate = useNavigate();
  const { cart, clearCart, addOrder, selectedLocation } = useApp();
  const [paymentMethod, setPaymentMethod] = useState<string>('credit');
  const [isProcessing, setIsProcessing] = useState(false);
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');
  const [deliveryDataConsent, setDeliveryDataConsent] = useState(false);
  const [externalPaymentConsent, setExternalPaymentConsent] = useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = 5;
  const total = subtotal + deliveryFee;
  const pointsToEarn = Math.floor(total);
  const location = locations.find((loc) => loc.id === selectedLocation);

  const handlePayment = async (e?: FormEvent) => {
    e?.preventDefault();

    if (!deliveryAddress.trim()) {
      toast.error('Por favor, preencha o endereço de entrega');
      return;
    }

    if (paymentMethod === 'credit' && (!cardNumber || !cardName || !cardExpiry || !cardCVV)) {
      toast.error('Por favor, preencha todos os dados do cartão');
      return;
    }

    if (!deliveryDataConsent) {
      toast.error('Confirme o uso do endereço para entrega do pedido');
      return;
    }

    if (!externalPaymentConsent) {
      toast.error('Confirme o envio dos dados ao sistema externo de pagamento');
      return;
    }

    setIsProcessing(true);
    await new Promise((resolve) => setTimeout(resolve, 2000));

    const orderId = `ORD-${Date.now()}`;
    addOrder({
      id: orderId,
      items: [...cart],
      total,
      status: 'preparing',
      createdAt: new Date(),
      locationId: selectedLocation || 'loc1',
      locationName: location?.name || 'Centro - Recife',
      deliveryAddress,
      paymentMethod: paymentMethod === 'credit' ? 'Cartão de Crédito' : paymentMethod === 'pix' ? 'PIX' : 'Dinheiro',
      pointsEarned: pointsToEarn,
    });

    clearCart();
    toast.success('Pagamento aprovado!', { description: `Você ganhou ${pointsToEarn} pontos.` });
    navigate(`/order-tracking/${orderId}`);
  };

  if (cart.length === 0) {
    navigate('/home');
    return null;
  }

  const paymentOptions = [
    { id: 'credit', label: 'Cartão de Crédito', icon: CreditCard, accent: 'bg-[linear-gradient(135deg,#d76f38_0%,#f0b24d_100%)]' },
    { id: 'pix', label: 'PIX', icon: Smartphone, accent: 'bg-[linear-gradient(135deg,#3f7a56_0%,#68a170_100%)]' },
    { id: 'cash', label: 'Dinheiro', icon: Banknote, accent: 'bg-[linear-gradient(135deg,#c95533_0%,#d76f38_100%)]' },
  ];

  return (
    <AppScreen>
      <PageHeader title="Pagamento" subtitle="Finalize seu pedido com segurança" onBack={() => navigate('/cart')} />

      <div className="flex-1 px-4 pb-48 pt-5">
        <form onSubmit={handlePayment} className="space-y-4">
          <div className="nordeste-card p-5">
            <SectionTitle eyebrow="Entrega" title="Onde vamos levar seu pedido?" />
            <div className="mb-4 flex items-center gap-3 rounded-2xl bg-[#fff2df] p-3 text-sm text-[#6f4730]">
              <MapPin size={18} className="text-[#d76f38]" />
              {location?.name || 'Centro - Recife'}
            </div>
            <div className="space-y-2">
              <Label htmlFor="address" className="text-[#5f341c]">Endereço completo</Label>
              <Input id="address" placeholder="Rua, número, complemento" value={deliveryAddress} onChange={(e) => setDeliveryAddress(e.target.value)} required className="h-12" />
            </div>

            <div className="mt-4 rounded-2xl border border-[#e8c8a5] bg-[#fff8ef] p-4 text-sm text-[#6f4730]">
              <div className="mb-2 flex items-center gap-2 font-semibold text-[#5f341c]">
                <ShieldCheck size={18} className="text-[#3f7a56]" />
                Uso dos dados de entrega
              </div>
              <p className="mb-3 leading-6">
                O endereço informado será utilizado apenas para entrega, identificação do pedido e registro no histórico da conta.
              </p>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={deliveryDataConsent}
                  onChange={(e) => setDeliveryDataConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#d76f38]"
                  required
                />
                <span>Autorizo o uso do endereço para entrega e acompanhamento deste pedido.</span>
              </label>
            </div>
          </div>

          <div className="nordeste-card p-5">
            <SectionTitle eyebrow="Pagamento" title="Como você quer pagar?" />
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
              {paymentOptions.map((option) => {
                const Icon = option.icon;
                const active = paymentMethod === option.id;
                return (
                  <label key={option.id} className={`flex cursor-pointer items-center gap-3 rounded-[22px] border p-4 transition ${active ? 'border-[#e6aa65] bg-[#fff7ec]' : 'border-[#efd8bc] bg-[rgba(255,252,247,0.72)]'}`}>
                    <RadioGroupItem value={option.id} />
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl text-white shadow-sm ${option.accent}`}>
                      <Icon size={22} />
                    </div>
                    <span className="font-medium text-[#5f341c]">{option.label}</span>
                  </label>
                );
              })}
            </RadioGroup>

            {paymentMethod === 'credit' && (
              <div className="mt-5 grid grid-cols-1 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber" className="text-[#5f341c]">Número do cartão</Label>
                  <Input id="cardNumber" placeholder="0000 0000 0000 0000" value={cardNumber} onChange={(e) => setCardNumber(e.target.value)} className="h-12" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardName" className="text-[#5f341c]">Nome impresso</Label>
                  <Input id="cardName" placeholder="Nome completo" value={cardName} onChange={(e) => setCardName(e.target.value)} className="h-12" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="cardExpiry" className="text-[#5f341c]">Validade</Label>
                    <Input id="cardExpiry" placeholder="MM/AA" value={cardExpiry} onChange={(e) => setCardExpiry(e.target.value)} className="h-12" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cardCVV" className="text-[#5f341c]">CVV</Label>
                    <Input id="cardCVV" placeholder="123" value={cardCVV} onChange={(e) => setCardCVV(e.target.value)} className="h-12" />
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 rounded-2xl border border-[#e8c8a5] bg-[#fff8ef] p-4 text-sm text-[#6f4730]">
              <div className="mb-2 flex items-center gap-2 font-semibold text-[#5f341c]">
                <ShieldCheck size={18} className="text-[#3f7a56]" />
                Processamento externo
              </div>
              <p className="mb-3 leading-6">
                O pagamento será enviado a um serviço externo de validação. O app simula esse envio e não deve armazenar dados sensíveis de cartão.
              </p>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={externalPaymentConsent}
                  onChange={(e) => setExternalPaymentConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#d76f38]"
                  required
                />
                <span>Entendo que os dados de pagamento serão processados por um serviço externo.</span>
              </label>
            </div>
          </div>
        </form>
      </div>

      <div className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-[393px] px-4 pb-4 pt-2">
        <div className="nordeste-card rounded-[28px] p-5">
          <div className="mb-3 flex items-center justify-between rounded-2xl bg-[#fff0da] px-4 py-3 text-[#8b5638]">
            <div className="flex items-center gap-2 text-sm font-medium"><Star size={16} className="text-[#d98c2c]" /> Você ganha {pointsToEarn} pontos</div>
            <span className="text-xs font-semibold text-[#3f7a56]">Fidelidade</span>
          </div>
          <div className="space-y-2 text-sm text-[#7e5d49]">
            <div className="flex justify-between"><span>Subtotal</span><span>R$ {subtotal.toFixed(2).replace('.', ',')}</span></div>
            <div className="flex justify-between"><span>Entrega</span><span>R$ {deliveryFee.toFixed(2).replace('.', ',')}</span></div>
            <div className="nordeste-divider my-2" />
            <div className="flex justify-between text-base font-semibold text-[#5f341c]"><span>Total</span><span className="nordeste-price text-xl">R$ {total.toFixed(2).replace('.', ',')}</span></div>
          </div>
          <Button onClick={() => handlePayment()} disabled={isProcessing} className="mt-4 h-12 w-full text-base">
            {isProcessing ? <><Loader2 className="mr-2 animate-spin" size={18} /> Processando...</> : 'Confirmar pagamento'}
          </Button>
        </div>
      </div>
    </AppScreen>
  );
}
