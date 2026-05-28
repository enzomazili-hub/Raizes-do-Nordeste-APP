import { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { Gift, House, MapPin, ShoppingBag, User } from 'lucide-react';

import { useApp } from '../context/AppContext';
import { cn } from './ui/utils';

interface AppScreenProps {
  children: ReactNode;
  className?: string;
}

export function AppScreen({ children, className }: AppScreenProps) {
  return <div className={cn('nordeste-screen min-h-screen flex flex-col', className)}>{children}</div>;
}

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  onBack?: () => void;
  rightSlot?: ReactNode;
}

export function PageHeader({ title, subtitle, onBack, rightSlot }: PageHeaderProps) {
  return (
    <div className="nordeste-header relative overflow-hidden px-4 pb-5 pt-4 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30">
        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10" />
        <div className="absolute left-8 top-5 h-16 w-16 rounded-full border border-white/20" />
        <div className="absolute bottom-3 right-12 h-8 w-8 rotate-12 rounded-lg bg-white/10" />
      </div>

      <div className="relative flex items-center gap-3">
        {onBack ? (
          <button
            onClick={onBack}
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/20 bg-white/12 shadow-sm backdrop-blur-sm transition-transform duration-150 hover:scale-[1.02]"
            aria-label="Voltar"
          >
            <span className="text-2xl leading-none">←</span>
          </button>
        ) : (
          <div className="w-11" />
        )}

        <div className="flex-1 text-center">
          <h1 className="text-xl font-semibold tracking-[0.01em] text-white">{title}</h1>
          {subtitle ? <p className="mt-0.5 text-xs text-white/85">{subtitle}</p> : null}
        </div>

        <div className="flex min-w-[44px] justify-end">{rightSlot ?? <div className="w-11" />}</div>
      </div>
    </div>
  );
}

interface SectionTitleProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export function SectionTitle({ eyebrow, title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-4">
      {eyebrow ? <p className="nordeste-eyebrow">{eyebrow}</p> : null}
      <h2 className="text-[1.35rem] font-semibold text-[#5f341c]">{title}</h2>
      {subtitle ? <p className="mt-1 text-sm text-[#7e5d49]">{subtitle}</p> : null}
    </div>
  );
}

interface BottomNavProps {
  current: 'home' | 'locations' | 'cart' | 'loyalty' | 'profile';
}

export function BottomNav({ current }: BottomNavProps) {
  const navigate = useNavigate();
  const { cart } = useApp();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const items = [
    { key: 'home', label: 'Início', icon: House, onClick: () => navigate('/home') },
    { key: 'locations', label: 'Cardápio', icon: MapPin, onClick: () => navigate('/locations') },
    { key: 'cart', label: 'Sacola', icon: ShoppingBag, onClick: () => navigate('/cart') },
    { key: 'loyalty', label: 'Fidelidade', icon: Gift, onClick: () => navigate('/loyalty') },
    { key: 'profile', label: 'Perfil', icon: User, onClick: () => navigate('/profile') },
  ] as const;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-30 mx-auto max-w-[393px] px-3 pb-3 pt-2">
      <div className="nordeste-nav rounded-[28px] px-2 py-2 shadow-[0_18px_40px_rgba(135,83,43,0.22)] backdrop-blur-xl">
        <div className="flex items-center justify-between gap-1">
          {items.map((item) => {
            const Icon = item.icon;
            const active = current === item.key;
            return (
              <button
                key={item.key}
                onClick={item.onClick}
                className={cn(
                  'relative flex min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 transition-all duration-150',
                  active ? 'bg-[#fff7ec] text-[#d76f38] shadow-sm' : 'text-[#8f6f5b] hover:bg-white/50',
                )}
              >
                <Icon size={20} strokeWidth={active ? 2.4 : 2} />
                <span className="text-[11px] font-medium">{item.label}</span>
                {item.key === 'cart' && cartCount > 0 ? (
                  <span className="absolute right-3 top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#dc6437] px-1 text-[10px] font-semibold text-white">
                    {cartCount}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
