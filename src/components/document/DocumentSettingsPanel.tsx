import React from 'react';
import { Sliders } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { AbntProject } from '@/types/abnt';
import { showSuccess } from '@/utils/toast';

interface DocumentSettingsPanelProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
}

export const DocumentSettingsPanel: React.FC<DocumentSettingsPanelProps> = ({
  project,
  onChange,
}) => {
  const handleSettingChange = (field: string, value: any) => {
    onChange({
      ...project,
      settings: {
        ...project.settings,
        [field]: value,
      },
    });
  };

  const handleApplyDefaults = () => {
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
    showSuccess('Configurações ABNT aplicadas!');
  };

  return (
    <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl space-y-6 text-white">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <h3 className="text-md font-bold text-cyan-300 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          Ajustes de Margem e Fonte
        </h3>
        <button
          onClick={handleApplyDefaults}
          className="text-xs font-bold text-cyan-300 hover:underline"
        >
          Restaurar Padrão ABNT
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <Label className="text-xs text-slate-200">Fonte do Documento</Label>
          <Select
            value={project.settings.fontFamily}
            onValueChange={(val) => handleSettingChange('fontFamily', val)}
          >
            <SelectTrigger className="bg-black/40 border-white/20 text-white text-xs">
              <SelectValue placeholder="Selecione a fonte" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20 text-white">
              <SelectItem value="Times New Roman">Times New Roman (Oficial)</SelectItem>
              <SelectItem value="Arial">Arial (Oficial)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-slate-200">Espaçamento entre Linhas</Label>
          <Select
            value={project.settings.lineSpacing}
            onValueChange={(val) => handleSettingChange('lineSpacing', val)}
          >
            <SelectTrigger className="bg-black/40 border-white/20 text-white text-xs">
              <SelectValue placeholder="Selecione o espaçamento" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20 text-white">
              <SelectItem value="1.5">1,5 (Padrão ABNT)</SelectItem>
              <SelectItem value="1.0">1,0 (Simples)</SelectItem>
              <SelectItem value="2.0">2,0 (Duplo)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
};