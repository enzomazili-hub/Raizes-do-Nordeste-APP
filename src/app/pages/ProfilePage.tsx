import { useNavigate } from 'react-router';
import { ChevronRight, Gift, History, LogOut, Mail, MapPin, Phone } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { AppScreen, BottomNav, PageHeader, SectionTitle } from '../components/AppScaffold';

export function ProfilePage() {
  const navigate = useNavigate();
  const { user, setUser, orders } = useApp();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <AppScreen>
      <PageHeader title="Meu perfil" subtitle="Seus dados, pedidos e benefícios" onBack={() => navigate('/home')} />

      <div className="flex-1 px-5 pb-28 pt-5">
        <div className="nordeste-card mb-6 p-6">
          <div className="mb-5 flex items-center gap-4">
            <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[linear-gradient(135deg,#d76f38_0%,#f0b24d_100%)] text-3xl font-bold text-white shadow-md">
              {(user?.name?.charAt(0) || 'U').toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-semibold text-[#5f341c]">{user?.name}</h2>
              <p className="mt-1 text-sm text-[#7e5d49]">Membro da casa e apaixonado pelos sabores do Nordeste.</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 rounded-2xl bg-[#fff3e2] p-3 text-sm text-[#6f4730]"><Mail size={18} className="text-[#d76f38]" /> {user?.email}</div>
            <div className="flex items-center gap-3 rounded-2xl bg-[#fff3e2] p-3 text-sm text-[#6f4730]"><Phone size={18} className="text-[#d76f38]" /> {user?.phone}</div>
          </div>
        </div>

        <div className="mb-6 grid grid-cols-2 gap-4">
          <div className="nordeste-soft-card p-4">
            <p className="mb-1 text-sm text-[#7e5d49]">Pontos acumulados</p>
            <p className="text-3xl font-bold text-[#5f341c]">{user?.loyaltyPoints || 0}</p>
            <div className="mt-3 inline-flex rounded-full bg-[#fff4df] p-2 text-[#d4912f]"><Gift size={18} /></div>
          </div>
          <div className="nordeste-soft-card p-4">
            <p className="mb-1 text-sm text-[#7e5d49]">Pedidos feitos</p>
            <p className="text-3xl font-bold text-[#5f341c]">{orders.length}</p>
            <div className="mt-3 inline-flex rounded-full bg-[#e8f3ea] p-2 text-[#3f7a56]"><History size={18} /></div>
          </div>
        </div>

        <div className="mb-6">
          <SectionTitle eyebrow="Atalhos" title="Acessos rápidos" />
          <div className="nordeste-card overflow-hidden">
            {[
              { icon: History, label: 'Histórico de Pedidos', onClick: () => navigate('/orders') },
              { icon: Gift, label: 'Programa de Fidelidade', onClick: () => navigate('/loyalty') },
              { icon: MapPin, label: 'Unidades', onClick: () => navigate('/locations') },
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <button key={item.label} onClick={item.onClick} className={`flex w-full items-center justify-between p-4 text-left ${index < 2 ? 'border-b border-[#f0dcc8]' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#fff1df] text-[#d76f38]"><Icon size={18} /></div>
                    <span className="font-medium text-[#5f341c]">{item.label}</span>
                  </div>
                  <ChevronRight size={18} className="text-[#b4876d]" />
                </button>
              );
            })}
          </div>
        </div>

        <Button onClick={handleLogout} variant="outline" className="h-12 w-full gap-2 text-base">
          <LogOut size={18} /> Sair da Conta
        </Button>
      </div>

      <BottomNav current="profile" />
    </AppScreen>
  );
}
