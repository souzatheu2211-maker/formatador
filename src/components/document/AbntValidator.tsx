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
    showSuccess('Todas as inconsistências de formatação foram corrigidas automaticamente!');
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <h3 className="text-md font-semibold text-slate-800 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-600" />
          Validador Automático ABNT
        </h3>
        <Button
          size="sm"
          onClick={handleAutoFixAll}
          className="text-xs bg-emerald-600 hover:bg-emerald-700 text-white"
        >
          Corrigir Tudo Automático
        </Button>
      </div>

      <div className="space-y-3">
        {issues.map((issue) => (
          <div
            key={issue.id}
            className={`p-3 rounded-lg border flex items-start space-x-3 ${
              issue.severity === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : issue.severity === 'warning'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-red-50 border-red-200 text-red-900'
            }`}
          >
            {issue.severity === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : issue.severity === 'warning' ? (
              <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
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