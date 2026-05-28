import { useState } from 'react';
import { useNavigate } from 'react-router';
import { CheckCircle, Gift, Star, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Progress } from '../components/ui/progress';
import { loyaltyRewards } from '../data/mockData';
import { AppScreen, BottomNav, PageHeader, SectionTitle } from '../components/AppScaffold';

export function LoyaltyPage() {
  const navigate = useNavigate();
  const { user, setUser } = useApp();
  const [redeemedRewards, setRedeemedRewards] = useState<string[]>([]);

  const pointsToNextTier = 500;
  const progressPercent = Math.min(((user?.loyaltyPoints || 0) / pointsToNextTier) * 100, 100);

  const handleRedeem = (rewardId: string, pointsRequired: number, rewardName: string) => {
    if (!user) return;
    if (user.loyaltyPoints < pointsRequired) {
      toast.error('Pontos insuficientes');
      return;
    }

    setUser({ ...user, loyaltyPoints: user.loyaltyPoints - pointsRequired });
    setRedeemedRewards([...redeemedRewards, rewardId]);
    toast.success('Recompensa resgatada!', { description: `${rewardName} adicionado à sua conta` });
  };

  return (
    <AppScreen>
      <PageHeader title="Programa de fidelidade" subtitle="Ganhe pontos e troque por recompensas" onBack={() => navigate('/home')} />

      <div className="flex-1 px-5 pb-28 pt-5">
        <div className="mb-6 overflow-hidden rounded-[30px] bg-[linear-gradient(135deg,#d76f38_0%,#e59d41_100%)] p-6 text-white shadow-[0_16px_32px_rgba(183,98,45,0.22)]">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
              <Star size={28} />
            </div>
            <div>
              <p className="text-sm text-white/80">Seus pontos</p>
              <p className="text-4xl font-bold">{user?.loyaltyPoints || 0}</p>
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-white/90">
              <span>Progresso para o próximo nível</span>
              <span>{user?.loyaltyPoints || 0} / {pointsToNextTier}</span>
            </div>
            <Progress value={progressPercent} className="h-2 bg-white/20" />
          </div>
        </div>

        <div className="nordeste-card mb-6 p-5">
          <SectionTitle eyebrow="Como funciona" title="Pedir também vale prêmio" />
          <div className="space-y-4">
            {[
              ['1', 'Ganhe pontos', 'A cada R$ 1,00 gasto você ganha 1 ponto'],
              ['2', 'Acumule sem pressa', 'Seus pontos ficam salvos para usar nas próximas visitas'],
              ['3', 'Resgate recompensas', 'Troque seus pontos por benefícios e delícias da casa'],
            ].map(([step, title, description]) => (
              <div key={step} className="flex items-start gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[linear-gradient(135deg,#3f7a56_0%,#68a170_100%)] text-sm font-semibold text-white">{step}</div>
                <div>
                  <p className="font-medium text-[#5f341c]">{title}</p>
                  <p className="mt-1 text-sm leading-6 text-[#7e5d49]">{description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <section>
          <SectionTitle eyebrow="Benefícios" title="Recompensas disponíveis" subtitle="Escolha o que faz mais sentido para o seu momento." />
          <div className="space-y-3">
            {loyaltyRewards.map((reward, index) => {
              const canRedeem = (user?.loyaltyPoints || 0) >= reward.pointsRequired;
              const isRedeemed = redeemedRewards.includes(reward.id);
              return (
                <div key={reward.id} className="nordeste-card relative overflow-hidden p-4">
                  <div className={`absolute left-0 top-0 h-full w-2 ${index % 2 === 0 ? 'bg-[linear-gradient(180deg,#d76f38,#f0b24d)]' : 'bg-[linear-gradient(180deg,#3f7a56,#71aa78)]'}`} />
                  {isRedeemed ? (
                    <div className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-[#3f7a56] px-3 py-1 text-xs font-medium text-white">
                      <CheckCircle size={14} /> Resgatado
                    </div>
                  ) : null}
                  <div className="flex items-start gap-4 pl-2">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#fff2df] text-[#d76f38]">
                      <Gift size={30} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-semibold text-[#5f341c]">{reward.name}</h3>
                      <p className="mt-1 text-sm leading-6 text-[#7e5d49]">{reward.description}</p>
                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="inline-flex items-center gap-1 rounded-full bg-[#fff4df] px-3 py-1 text-sm font-medium text-[#d4912f]">
                          <Star size={16} /> {reward.pointsRequired} pontos
                        </div>
                        <Button size="sm" disabled={!canRedeem || isRedeemed} onClick={() => handleRedeem(reward.id, reward.pointsRequired, reward.name)} variant={canRedeem && !isRedeemed ? 'default' : 'outline'}>
                          {isRedeemed ? 'Resgatado' : 'Resgatar'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      <BottomNav current="loyalty" />
    </AppScreen>
  );
}
