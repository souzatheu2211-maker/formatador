import React from 'react';
import { Instagram, Code2, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-auto bg-slate-950/80 backdrop-blur-xl border-t border-white/10 py-8 px-6 text-white text-center shadow-2xl relative z-10">
      <div className="max-w-5xl mx-auto space-y-4">
        
        {/* Instagram button */}
        <div className="flex justify-center">
          <a
            href="https://instagram.com/theu_souz2"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 hover:from-purple-500 hover:to-orange-400 text-white font-bold text-xs px-4 py-2 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            <Instagram className="w-4 h-4" />
            <span>Siga no Instagram @theu_souz2</span>
          </a>
        </div>

        {/* Matheus Souza Credits */}
        <div className="space-y-1 text-xs">
          <p className="font-extrabold tracking-widest text-indigo-400 uppercase text-sm">
            CRIADO POR MATHEUS SOUZA
          </p>
          <p className="font-medium text-slate-300 flex items-center justify-center gap-1.5 text-[11px]">
            <Code2 className="w-3.5 h-3.5 text-indigo-400" />
            DESENVOLVEDOR DE SISTEMAS
          </p>
          <p className="text-[10px] text-slate-400 pt-1">
            2026 TODOS OS DIREITOS RESERVADOS
          </p>
        </div>

      </div>
    </footer>
  );
};