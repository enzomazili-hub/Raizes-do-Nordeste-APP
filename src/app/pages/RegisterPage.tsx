import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppScreen, PageHeader } from '../components/AppScaffold';
import logoImage from '../../assets/logo-raizes-do-nordeste.png';

export function RegisterPage() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      alert('As senhas não coincidem');
      return;
    }

    if (!privacyConsent) {
      alert('Para continuar, é necessário aceitar o uso dos dados conforme a LGPD.');
      return;
    }
    setUser({
      id: '1',
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      loyaltyPoints: 0,
    });
    navigate('/home');
  };

  return (
    <AppScreen>
      <PageHeader title="Cadastro" subtitle="Crie sua conta e viva essa experiência" onBack={() => navigate('/')} />

      <div className="flex-1 px-5 py-5 pb-10">
        <div className="mb-5 flex justify-center">
          <div className="rounded-[26px] bg-[rgba(255,248,238,0.72)] px-6 py-4 shadow-[0_14px_32px_rgba(153,103,63,0.12)] backdrop-blur-sm">
            <ImageWithFallback src={logoImage} alt="Raízes do Nordeste" className="h-24 w-auto object-contain" />
          </div>
        </div>

        <div className="nordeste-card p-6">
          <h2 className="mb-1 text-center text-2xl font-semibold text-[#5f341c]">Criar conta</h2>
          <p className="mb-6 text-center text-sm text-[#7e5d49]">Cadastre-se para pedir, acumular pontos e aproveitar as promoções.</p>

          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-[#5f341c]">Nome completo</Label>
              <Input id="name" type="text" placeholder="Seu nome" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#5f341c]">E-mail</Label>
              <Input id="email" type="email" placeholder="seu@email.com" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-[#5f341c]">Telefone</Label>
              <Input id="phone" type="tel" placeholder="(00) 00000-0000" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} required className="h-12" />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="password" className="text-[#5f341c]">Senha</Label>
                <Input id="password" type="password" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({ ...formData, password: e.target.value })} required className="h-12" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-[#5f341c]">Confirmar senha</Label>
                <Input id="confirmPassword" type="password" placeholder="••••••••" value={formData.confirmPassword} onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })} required className="h-12" />
              </div>
            </div>

            <div className="rounded-2xl border border-[#e8c8a5] bg-[#fff8ef] p-4 text-sm text-[#6f4730]">
              <p className="mb-3 font-semibold text-[#5f341c]">Privacidade e uso dos dados</p>
              <p className="mb-3 leading-6">
                Usaremos nome, e-mail e telefone para criar sua conta, identificar seus pedidos, registrar histórico de compras e calcular pontos de fidelidade.
              </p>
              <label className="flex cursor-pointer items-start gap-3">
                <input
                  type="checkbox"
                  checked={privacyConsent}
                  onChange={(e) => setPrivacyConsent(e.target.checked)}
                  className="mt-1 h-4 w-4 accent-[#d76f38]"
                  required
                />
                <span>
                  Li e concordo com o uso dos meus dados para cadastro, pedidos e programa de fidelidade.
                </span>
              </label>
            </div>

            <Button type="submit" className="nordeste-gradient-btn mt-2 h-12 w-full text-base">
              Cadastrar
            </Button>
          </form>
        </div>
      </div>
    </AppScreen>
  );
}
