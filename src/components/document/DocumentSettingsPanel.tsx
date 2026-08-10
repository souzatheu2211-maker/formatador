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
    showSuccess('Configurações ABNT recomendadas aplicadas!');
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
        <h3 className="text-md font-semibold text-slate-800 flex items-center gap-2">
          <Sliders className="w-4 h-4 text-indigo-600" />
          Ajustes de Margem, Fonte e Posição
        </h3>
        <button
          onClick={handleApplyDefaults}
          className="text-xs font-semibold text-indigo-600 hover:underline"
        >
          Restaurar Padrão ABNT
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Font Family */}
        <div className="space-y-2">
          <Label>Fonte do Documento</Label>
          <Select
            value={project.settings.fontFamily}
            onValueChange={(val) => handleSettingChange('fontFamily', val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione a fonte" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Times New Roman">Times New Roman (Oficial)</SelectItem>
              <SelectItem value="Arial">Arial (Oficial)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Line Spacing */}
        <div className="space-y-2">
          <Label>Espaçamento entre Linhas</Label>
          <Select
            value={project.settings.lineSpacing}
            onValueChange={(val) => handleSettingChange('lineSpacing', val)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Selecione o espaçamento" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1.5">1,5 (Padrão ABNT)</SelectItem>
              <SelectItem value="1.0">1,0 (Simples - Citações)</SelectItem>
              <SelectItem value="1.15">1,15</SelectItem>
              <SelectItem value="2.0">2,0 (Duplo)</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Margins */}
        <div className="space-y-2 md:col-span-2">
          <Label className="font-semibold text-slate-700">Margens do Papel A4 (cm)</Label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div>
              <span className="text-xs text-slate-500">Superior</span>
              <Input
                type="number"
                value={project.settings.marginTopCm}
                onChange={(e) => handleSettingChange('marginTopCm', parseFloat(e.target.value) || 3)}
              />
            </div>
            <div>
              <span className="text-xs text-slate-500">Esquerda</span>
              <Input
                type="number"
                value={project.settings.marginLeftCm}
                onChange={(e) => handleSettingChange('marginLeftCm', parseFloat(e.target.value) || 3)}
              />
            </div>
            <div>
              <span className="text-xs text-slate-500">Inferior</span>
              <Input
                type="number"
                value={project.settings.marginBottomCm}
                onChange={(e) => handleSettingChange('marginBottomCm', parseFloat(e.target.value) || 2)}
              />
            </div>
            <div>
              <span className="text-xs text-slate-500">Direita</span>
              <Input
                type="number"
                value={project.settings.marginRightCm}
                onChange={(e) => handleSettingChange('marginRightCm', parseFloat(e.target.value) || 2)}
              />
            </div>
          </div>
        </div>

        {/* Nature text for Folha de Rosto */}
        <div className="space-y-2 md:col-span-2">
          <Label>Texto de Natureza do Trabalho (Folha de Rosto)</Label>
          <textarea
            className="w-full p-3 text-xs border border-slate-200 rounded-lg"
            rows={3}
            value={project.settings.natureText}
            onChange={(e) => handleSettingChange('natureText', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};