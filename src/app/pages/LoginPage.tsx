import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ImageWithFallback } from '../components/ImageWithFallback';
import { AppScreen } from '../components/AppScaffold';
import logoImage from '../../assets/logo-raizes-do-nordeste.png';

export function LoginPage() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    setUser({
      id: '1',
      name: 'Maria Silva',
      email: email || 'maria@raizes.com.br',
      phone: '(81) 99999-9999',
      loyaltyPoints: 250,
    });
    navigate('/home');
  };

  return (
    <AppScreen className="items-center justify-center px-6 py-10">
      <div className="w-full max-w-[393px]">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-4 flex w-full justify-center">
            <div className="rounded-[30px] bg-[rgba(255,248,238,0.72)] px-8 py-6 shadow-[0_14px_32px_rgba(153,103,63,0.14)] backdrop-blur-sm">
              <ImageWithFallback src={logoImage} alt="Raízes do Nordeste" className="h-44 w-auto object-contain" />
            </div>
          </div>
          <p className="nordeste-eyebrow">Bem-vindo</p>
          <h1 className="text-[2rem] font-semibold text-[#5f341c]">Entre no clima do Nordeste</h1>
          <p className="mx-auto mt-2 max-w-[290px] text-sm leading-6 text-[#7e5d49]">
            Faça seu pedido com uma experiência mais viva, colorida e cheia de sabor.
          </p>
        </div>

        <div className="nordeste-card p-7">
          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-[#5f341c]">E-mail</Label>
              <Input id="email" type="email" placeholder="seu@email.com" value={email} onChange={(e) => setEmail(e.target.value)} required className="h-12" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-[#5f341c]">Senha</Label>
              <Input id="password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required className="h-12" />
            </div>

            <Button type="submit" className="nordeste-gradient-btn h-12 w-full text-base">
              Entrar
            </Button>
          </form>

          <div className="mt-6 text-center">
            <button onClick={() => navigate('/register')} className="text-sm font-medium text-[#3f7a56]">
              Não tem conta? <span className="underline">Cadastre-se</span>
            </button>
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-[#81614d]">Sabores autênticos, cultura viva e tradição em cada detalhe.</p>
      </div>
    </AppScreen>
  );
}
