import React, { useState } from 'react';
import { ListTree, Plus, ArrowUp, ArrowDown, Indent, Outdent, Trash2, Edit2, Check, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AbntProject, Section, SectionType } from '@/types/abnt';
import { calculateSectionNumbers } from '@/lib/abnt/formatter';
import { AiImporterModal } from './AiImporterModal';
import { showSuccess } from '@/utils/toast';

interface StructureEditorProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
  onNext: () => void;
  onBack: () => void;
}

export const StructureEditor: React.FC<StructureEditorProps> = ({
  project,
  onChange,
  onNext,
  onBack,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [newSectionTitle, setNewSectionTitle] = useState('');
  const [newSectionType, setNewSectionType] = useState<SectionType>('secao');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const updateSections = (rawSections: Section[]) => {
    const calculated = calculateSectionNumbers(rawSections);
    onChange({
      ...project,
      sections: calculated,
    });
  };

  const handleAddSection = () => {
    if (!newSectionTitle.trim()) return;

    let level: 1 | 2 | 3 = 1;
    if (newSectionType === 'subsecao') level = 2;
    if (newSectionType === 'subsubsecao') level = 3;

    const newSec: Section = {
      id: 'sec-' + Date.now(),
      title: newSectionTitle.trim(),
      level: level,
      type: newSectionType,
      order: project.sections.length + 1,
      content: `<p>Conteúdo da seção ${newSectionTitle}...</p>`,
    };

    updateSections([...project.sections, newSec]);
    setNewSectionTitle('');
    showSuccess('Seção adicionada com sucesso!');
  };

  const handleMove = (index: number, direction: 'up' | 'down') => {
    const list = [...project.sections];
    const targetIdx = direction === 'up' ? index - 1 : index + 1;

    if (targetIdx < 0 || targetIdx >= list.length) return;

    const temp = list[index];
    list[index] = list[targetIdx];
    list[targetIdx] = temp;

    const reordered = list.map((sec, i) => ({ ...sec, order: i + 1 }));
    updateSections(reordered);
  };

  const handleLevelChange = (index: number, delta: number) => {
    const list = [...project.sections];
    const sec = list[index];

    let newLevel = (sec.level + delta) as 1 | 2 | 3;
    if (newLevel < 1) newLevel = 1;
    if (newLevel > 3) newLevel = 3;

    list[index] = { ...sec, level: newLevel };
    updateSections(list);
  };

  const handleDeleteSection = (id: string) => {
    const filtered = project.sections.filter((s) => s.id !== id);
    updateSections(filtered);
    showSuccess('Seção removida.');
  };

  const handleStartEditing = (sec: Section) => {
    setEditingId(sec.id);
    setEditTitle(sec.title);
  };

  const handleSaveTitle = (id: string) => {
    const updated = project.sections.map((s) =>
      s.id === id ? { ...s, title: editTitle } : s
    );
    updateSections(updated);
    setEditingId(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      {/* Header explanation */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
            <ListTree className="w-5 h-5 text-indigo-600" />
            2. Estrutura e Sumário Automático
          </h2>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Monte o esqueleto do seu trabalho ou use o assistente IA para colar o texto completo.
          </p>
        </div>

        <Button
          onClick={() => setIsAiModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-sm shrink-0"
        >
          <Sparkles className="w-4 h-4 mr-1.5" />
          Importar Texto via IA
        </Button>
      </div>

      {/* Add New Section Controls */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-sm font-semibold text-slate-800">Adicionar Nova Seção / Tópico</h3>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Input
            placeholder="Título do capítulo ou seção (ex: REVISÃO DE LITERATURA)"
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            className="flex-1 text-sm"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddSection();
            }}
          />

          <Select
            value={newSectionType}
            onValueChange={(val: SectionType) => setNewSectionType(val)}
          >
            <SelectTrigger className="w-full sm:w-48 text-xs">
              <SelectValue placeholder="Tipo de seção" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="introducao">Introdução</SelectItem>
              <SelectItem value="secao">Seção Principal (Nível 1)</SelectItem>
              <SelectItem value="subsecao">Subseção (Nível 2)</SelectItem>
              <SelectItem value="subsubsecao">Subsubseção (Nível 3)</SelectItem>
              <SelectItem value="conclusao">Conclusão</SelectItem>
              <SelectItem value="anexo">Anexo</SelectItem>
              <SelectItem value="apendice">Apêndice</SelectItem>
            </SelectContent>
          </Select>

          <Button
            onClick={handleAddSection}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white shrink-0 text-xs"
          >
            <Plus className="w-4 h-4 mr-1" />
            Adicionar
          </Button>
        </div>
      </div>

      {/* Sections Tree List */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <h3 className="text-sm font-semibold text-slate-800">
            Estrutura do Sumário ({project.sections.length} seções)
          </h3>
          <span className="text-[11px] text-slate-500 hidden sm:inline-block">
            Use as setas para reordenar ou alterar recuos
          </span>
        </div>

        <div className="space-y-2">
          {project.sections.map((sec, idx) => {
            const indentClass =
              sec.level === 1
                ? 'ml-0 font-bold bg-slate-50 border-slate-300'
                : sec.level === 2
                ? 'ml-3 sm:ml-6 font-medium bg-white border-slate-200'
                : 'ml-6 sm:ml-12 font-normal text-slate-700 bg-white border-slate-200';

            return (
              <div
                key={sec.id}
                className={`flex items-center justify-between p-2.5 sm:p-3 rounded-lg border transition-all ${indentClass}`}
              >
                {/* Number & Title */}
                <div className="flex items-center space-x-2 flex-1 min-w-0 pr-2">
                  {sec.numbering && (
                    <span className="text-indigo-600 text-xs sm:text-sm font-mono shrink-0">
                      {sec.numbering}
                    </span>
                  )}

                  {editingId === sec.id ? (
                    <div className="flex items-center space-x-2 flex-1">
                      <Input
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="h-8 text-xs sm:text-sm"
                        autoFocus
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleSaveTitle(sec.id)}
                        className="h-8 w-8 text-emerald-600"
                      >
                        <Check className="w-4 h-4" />
                      </Button>
                    </div>
                  ) : (
                    <span className="text-xs sm:text-sm text-slate-900 truncate">
                      {sec.level === 1 ? sec.title.toUpperCase() : sec.title}
                    </span>
                  )}
                </div>

                {/* Controls */}
                <div className="flex items-center space-x-1 shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleLevelChange(idx, -1)}
                    disabled={sec.level <= 1}
                    className="h-7 w-7 text-slate-500 hover:text-slate-800"
                    title="Diminuir nível"
                  >
                    <Outdent className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleLevelChange(idx, 1)}
                    disabled={sec.level >= 3}
                    className="h-7 w-7 text-slate-500 hover:text-slate-800"
                    title="Aumentar nível"
                  >
                    <Indent className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleMove(idx, 'up')}
                    disabled={idx === 0}
                    className="h-7 w-7 text-slate-500 hover:text-slate-800"
                    title="Mover para cima"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleMove(idx, 'down')}
                    disabled={idx === project.sections.length - 1}
                    className="h-7 w-7 text-slate-500 hover:text-slate-800"
                    title="Mover para baixo"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleStartEditing(sec)}
                    className="h-7 w-7 text-slate-500 hover:text-slate-800"
                    title="Editar título"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDeleteSection(sec.id)}
                    className="h-7 w-7 text-slate-400 hover:text-red-600"
                    title="Excluir seção"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* AI Importer Modal */}
      <AiImporterModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onImport={(parsed) => onChange({ ...project, sections: parsed })}
      />

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 gap-2">
        <Button variant="outline" size="sm" onClick={onBack} className="text-xs">
          ← Configuração
        </Button>

        <Button
          onClick={onNext}
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-6 font-semibold"
        >
          Escrever Conteúdo →
        </Button>
      </div>
    </div>
  );
};