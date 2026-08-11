import React, { useState } from 'react';
import { Mail, Lock, LogIn, UserPlus, ArrowLeft, Sparkles, User, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { supabase } from '@/lib/supabase/client';
import { showSuccess, showError } from '@/utils/toast';
import { Footer } from '@/components/layout/Footer';

interface AuthPageProps {
  onAuthSuccess: (user: any) => void;
  onBackToHome: () => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onAuthSuccess, onBackToHome }) => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [nickname, setNickname] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showError('Preencha seu e-mail e senha para continuar.');
      return;
    }

    setLoading(true);

    try {
      if (isSignUp) {
        if (!nickname.trim()) {
          showError('Informe seu nome/apelido para criar a conta.');
          setLoading(false);
          return;
        }

        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            data: {
              nickname: nickname.trim(),
            },
          },
        });

        if (signUpError) throw signUpError;

        if (signUpData.session && signUpData.user) {
          showSuccess(`Conta criada com sucesso! Bem-vindo(a), ${nickname}!`);
          onAuthSuccess(signUpData.user);
          return;
        }

        // Tenta logar em seguida caso o Supabase não confirme e-mail
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (!signInError && signInData.user) {
          showSuccess(`Conta criada e autenticada!`);
          onAuthSuccess(signInData.user);
        } else {
          showSuccess('Conta criada com sucesso! Faça login abaixo.');
          setIsSignUp(false);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

        if (error) throw error;

        showSuccess('Acesso liberado com sucesso!');
        if (data.user) {
          onAuthSuccess(data.user);
        }
      }
    } catch (err: any) {
      console.error(err);
      showError(err.message || 'E-mail ou senha incorretos. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col font-sans relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      <div className="absolute inset-0 bg-[#050b14]/85 backdrop-blur-[3px] pointer-events-none" />

      {/* Bar de navegação superior */}
      <header className="p-3 sm:p-4 border-b border-white/10 bg-[#081224]/90 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBackToHome}
            className="text-slate-200 hover:text-white bg-white/10 hover:bg-white/20 text-xs rounded-xl h-8 border border-white/10"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Voltar
          </Button>

          <span className="font-extrabold text-white text-xs sm:text-sm tracking-tight uppercase">
            THEU FORMATA PRA VC
          </span>
        </div>
      </header>

      {/* Card de Autenticação Elegante */}
      <div className="flex-1 flex items-center justify-center p-4 z-10 my-auto">
        <div className="w-full max-w-md bg-[#081224]/90 backdrop-blur-2xl border border-cyan-500/30 p-6 sm:p-8 rounded-3xl shadow-[0_0_50px_rgba(6,182,212,0.15)] space-y-6 relative overflow-hidden">
          
          {/* Efeito Glow no topo do card */}
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-24 bg-cyan-500/20 blur-2xl rounded-full pointer-events-none" />

          <div className="text-center space-y-2 relative">
            <div className="inline-flex items-center space-x-1.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400/40 text-cyan-300 px-3.5 py-1 rounded-full text-xs font-bold shadow-md">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Acesso Obrigatório ao Sistema</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
              {isSignUp ? 'Criar Sua Conta' : 'Entrar na Sua Conta'}
            </h2>
            <p className="text-xs text-slate-300 font-medium">
              {isSignUp
                ? 'Preencha seus dados para começar a formatar'
                : 'Informe seu e-mail e senha para acessar seus trabalhos'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 relative">
            
            {/* Campo Nome (Apelido) no Cadastro */}
            {isSignUp && (
              <div className="space-y-1.5">
                <Label className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                  COMO QUER SER CHAMADO(A)?
                </Label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <Input
                    type="text"
                    placeholder="Ex: Ana Silva ou Matheus"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="pl-10 bg-black/60 border-white/20 text-white text-xs rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 h-10 font-medium"
                    required
                  />
                </div>
              </div>
            )}

            {/* Campo E-mail */}
            <div className="space-y-1.5">
              <Label className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                SEU E-MAIL ACADÊMICO OU PESSOAL
              </Label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <Input
                  type="email"
                  placeholder="estudante@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 bg-black/60 border-white/20 text-white text-xs rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 h-10 font-medium"
                  required
                />
              </div>
            </div>

            {/* Campo Senha com botão de ver/ocultar senha */}
            <div className="space-y-1.5">
              <Label className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                SUA SENHA DE ACESSO
              </Label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10 pr-10 bg-black/60 border-white/20 text-white text-xs rounded-2xl focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 h-10 font-medium"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-2.5 text-slate-400 hover:text-cyan-300 transition-colors p-0.5 rounded-lg"
                  title={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4 text-cyan-400" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs h-11 rounded-2xl shadow-lg shadow-cyan-500/25 mt-3 transition-all scale-[1.01] active:scale-[0.99]"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Aguarde...
                </span>
              ) : isSignUp ? (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Criar Minha Conta
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Entrar no Sistema
                </>
              )}
            </Button>
          </form>

          {/* Trocar entre Criar Conta e Fazer Login */}
          <div className="pt-3 text-center border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-cyan-300 hover:text-cyan-200 font-bold hover:underline transition-all"
            >
              {isSignUp
                ? 'Já tem uma conta? Clique aqui para entrar'
                : 'Ainda não tem conta? Cadastre-se aqui gratuitamente'}
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-400 font-semibold pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Seus dados e trabalhos salvos com segurança</span>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};