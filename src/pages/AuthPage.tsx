import React, { useState } from 'react';
import { BookOpen, Mail, Lock, LogIn, UserPlus, ArrowLeft, Sparkles, CheckCircle2 } from 'lucide-react';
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
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
        });

        if (error) throw error;

        showSuccess('Conta criada com sucesso! Faça login para continuar.');
        setIsSignUp(false);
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
    <div className="min-h-screen bg-[#070d19] text-slate-100 flex flex-col font-sans relative overflow-hidden">
      {/* Background Navy Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-sky-900/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-950/40 rounded-full blur-[120px] pointer-events-none" />

      {/* Top Bar */}
      <header className="p-4 sm:p-6 border-b border-white/10 bg-[#0b1528]/60 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBackToHome}
            className="text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 text-xs rounded-xl"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            Voltar
          </Button>

          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-700 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="font-extrabold text-white tracking-tight text-base">ABNT Fácil</span>
          </div>
        </div>
      </header>

      {/* Center Auth Glass Card */}
      <div className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-8">
        <div className="w-full max-w-md bg-[#0f1d36]/70 backdrop-blur-2xl border border-white/15 p-6 sm:p-8 rounded-3xl shadow-2xl space-y-6 relative">
          
          {/* Header */}
          <div className="text-center space-y-2">
            <div className="inline-flex items-center space-x-1.5 bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 px-3 py-1 rounded-full text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Autenticação Supabase</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              {isSignUp ? 'Criar Sua Conta' : 'Acessar o Sistema'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300">
              {isSignUp
                ? 'Cadastre-se para salvar e sincronizar seus trabalhos.'
                : 'Entre com seu e-mail para continuar seus estudos.'}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-200">E-mail</Label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <Input
                  type="email"
                  placeholder="seuemail@exemplo.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-9 bg-slate-900/80 border-white/15 text-white placeholder:text-slate-500 text-xs sm:text-sm rounded-xl focus:ring-2 focus:ring-cyan-500 h-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-slate-200">Senha</Label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <Input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-9 bg-slate-900/80 border-white/15 text-white placeholder:text-slate-500 text-xs sm:text-sm rounded-xl focus:ring-2 focus:ring-cyan-500 h-10"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-extrabold text-xs sm:text-sm h-11 rounded-xl shadow-lg shadow-cyan-500/20"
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
                  Entrar no ABNT Fácil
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