import React from 'react';
import { CheckCircle2, AlertTriangle, XCircle, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AbntProject } from '@/types/abnt';
import { validateAbntDocument } from '@/lib/abnt/formatter';
import { showSuccess } from '@/utils/toast';

interface AbntValidatorProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
}

export const AbntValidator: React.FC<AbntValidatorProps> = ({
  project,
  onChange,
}) => {
  const issues = validateAbntDocument(project);

  const handleAutoFixAll = () => {
    onChange({
      ...project,
      settings: {
        ...project.settings,
        marginTopCm: 3,
        marginLeftCm: 3,
        marginBottomCm: 2,
        marginRightCm: 2,
        fontFamily: 'Times New Roman',
        fontSizePt: 12,
        lineSpacing: '1.5',
        firstLineIndentCm: 1.25,
      },
    });
    showSuccess('Todas as configurações de formatação foram corrigidas automaticamente!');
  };

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl space-y-4 text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <h3 className="text-md font-bold text-cyan-300 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-cyan-400" />
          Validador Automático ABNT
        </h3>
        <Button
          size="sm"
          onClick={handleAutoFixAll}
          className="text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl"
        >
          Corrigir Tudo Automático
        </Button>
      </div>

      <div className="space-y-3">
        {issues.map((issue) => (
          <div
            key={issue.id}
            className={`p-3 rounded-xl border flex items-start space-x-3 ${
              issue.severity === 'success'
                ? 'bg-emerald-500/20 border-emerald-400/30 text-emerald-200'
                : issue.severity === 'warning'
                ? 'bg-amber-500/20 border-amber-400/30 text-amber-200'
                : 'bg-red-500/20 border-red-400/30 text-red-200'
            }`}
          >
            {issue.severity === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
            ) : issue.severity === 'warning' ? (
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
            )}

            <div className="flex-1">
              <h4 className="text-xs font-bold">{issue.title}</h4>
              <p className="text-xs opacity-90 mt-0.5">{issue.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};