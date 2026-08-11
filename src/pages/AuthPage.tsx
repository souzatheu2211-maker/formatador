import React, { useState } from 'react';
import { Mail, Lock, LogIn, UserPlus, ArrowLeft, Sparkles, User } from 'lucide-react';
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
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      showError('Preencha seu e-mail e senha.');
      return;
    }

    setLoading(true);

    try {
      if (isSignUp) {
        if (!nickname.trim()) {
          showError('Informe como você quer ser chamado.');
          setLoading(false);
          return;
        }

        const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              nickname: nickname.trim(),
            },
          },
        });

        if (signUpError) throw signUpError;

        // Se o Supabase já retornar sessão ativa, entra direto
        if (signUpData.session && signUpData.user) {
          showSuccess('Conta criada e logada com sucesso!');
          onAuthSuccess(signUpData.user);
          return;
        }

        // Tenta o login imediato sem exigir verificação
        const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (!signInError && signInData.user) {
          showSuccess('Conta criada e logada com sucesso!');
          onAuthSuccess(signInData.user);
        } else {
          showSuccess('Conta cadastrada com sucesso! Você já pode entrar.');
          setIsSignUp(false);
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;

        showSuccess('Login realizado com sucesso!');
        if (data.user) {
          onAuthSuccess(data.user);
        }
      }
    } catch (err: any) {
      console.error(err);
      showError(err.message || 'Falha na autenticação. Verifique os dados.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-[#050b14] text-slate-100 flex flex-col font-sans relative bg-cover bg-center bg-fixed"
      style={{ backgroundImage: "url('/bg_hero.png')" }}
    >
      <div className="absolute inset-0 bg-[#050b14]/80 backdrop-blur-[2px] pointer-events-none" />

      {/* Top Bar */}
      <header className="p-3 sm:p-4 border-b border-white/10 bg-[#0b1528]/80 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBackToHome}
            className="text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 text-xs rounded-xl h-8"
          >
            <ArrowLeft className="w-3.5 h-3.5 mr-1" />
            Voltar
          </Button>

          <span className="font-black text-white text-xs sm:text-sm tracking-tight uppercase">
            Formatador de Trabalhos
          </span>
        </div>
      </header>

      {/* Form Glass Card */}
      <div className="flex-1 flex items-center justify-center p-4 z-10 my-6">
        <div className="w-full max-w-md bg-[#0f1d36]/85 backdrop-blur-2xl border border-white/20 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-5">
          
          <div className="text-center space-y-1.5">
            <div className="inline-flex items-center space-x-1.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-3 py-0.5 rounded-full text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Acesso ao Sistema</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {isSignUp ? 'Criar Sua Conta' : 'Acessar o Sistema'}
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            
            {/* Nickname (Only on SignUp) */}
            {isSignUp && (
              <div className="space-y-1">
                <Label className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                  COMO VC QUER SER CHAMADO?
                </Label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <Input
                    type="text"
                    placeholder="Seu apelido ou nome"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    className="pl-9 bg-slate-900/90 border-white/15 text-white text-xs rounded-xl focus:ring-2 focus:ring-cyan-500 h-9"
                    required
                  />
                </div>
              </div>
            )}

            {/* Email */}
            <div className="space-y-1">
              <Label className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                DIGA UM EMAIL SEU AI
              </Label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <Input
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 bg-slate-900/90 border-white/15 text-white text-xs rounded-xl focus:ring-2 focus:ring-cyan-500 h-9"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <Label className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide">
                BOTE UM SENHA TB
              </Label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 bg-slate-900/90 border-white/15 text-white text-xs rounded-xl focus:ring-2 focus:ring-cyan-500 h-9"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs h-10 rounded-xl shadow-lg shadow-cyan-500/20 mt-2"
            >
              {loading ? (
                <span>Aguarde...</span>
              ) : isSignUp ? (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  Cadastrar Conta
                </>
              ) : (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  Entrar no Formatador
                </>
              )}
            </Button>
          </form>

          {/* Toggle Login/SignUp */}
          <div className="pt-2 text-center border-t border-white/10">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-xs text-cyan-300 hover:text-cyan-200 font-semibold"
            >
              {isSignUp
                ? 'Já possui uma conta? Faça login aqui'
                : 'Não tem conta ainda? Cadastre-se gratuitamente'}
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};