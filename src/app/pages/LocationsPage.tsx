import { useNavigate } from 'react-router';
import { ChevronRight, Clock3, MapPin } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { locations } from '../data/mockData';
import { AppScreen, BottomNav, PageHeader, SectionTitle } from '../components/AppScaffold';

export function LocationsPage() {
  const navigate = useNavigate();
  const { setSelectedLocation } = useApp();

  const handleSelectLocation = (locationId: string) => {
    setSelectedLocation(locationId);
    navigate(`/menu/${locationId}`);
  };

  return (
    <AppScreen>
      <PageHeader title="Escolha a unidade" subtitle="Selecione a loja para ver o cardápio disponível" onBack={() => navigate('/home')} />

      <div className="flex-1 px-5 pb-28 pt-5">
        <SectionTitle eyebrow="Nossas casas" title="Onde você quer pedir hoje?" subtitle="Cada unidade mantém o sabor regional e o clima acolhedor do Nordeste." />

        <div className="space-y-4">
          {locations.map((location, index) => (
            <button
              key={location.id}
              onClick={() => handleSelectLocation(location.id)}
              className="nordeste-card flex w-full items-start gap-4 p-5 text-left transition-transform duration-150 hover:-translate-y-0.5"
            >
              <div className={`mt-1 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-[20px] text-white shadow-md ${index % 2 === 0 ? 'bg-[linear-gradient(135deg,#d76f38_0%,#f0b24d_100%)]' : 'bg-[linear-gradient(135deg,#3f7a56_0%,#68a170_100%)]'}`}>
                <MapPin size={24} />
              </div>

              <div className="min-w-0 flex-1">
                <div className="mb-2 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold text-[#5f341c]">{location.name}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#7e5d49]">{location.address}</p>
                  </div>
                  <ChevronRight className="mt-1 text-[#d76f38]" size={22} />
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="nordeste-pill inline-flex items-center gap-2 px-3 py-1 text-xs font-medium">
                    <Clock3 size={14} />
                    Aberto agora
                  </span>
                  <span className="nordeste-pill inline-flex items-center gap-2 px-3 py-1 text-xs font-medium">
                    Pratos regionais
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <BottomNav current="locations" />
    </AppScreen>
  );
}
