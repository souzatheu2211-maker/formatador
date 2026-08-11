import React, { useState, useRef } from 'react';
import { ListTree, Plus, ArrowUp, ArrowDown, Indent, Outdent, Trash2, Edit2, Check, Sparkles, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { AbntProject, Section, SectionType } from '@/types/abnt';
import { calculateSectionNumbers } from '@/lib/abnt/formatter';
import { showSuccess, showError } from '@/utils/toast';
import { AiImporterModal } from './AiImporterModal';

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
  const [selectedLevel, setSelectedLevel] = useState<1 | 2 | 3>(1);
  const [specialType, setSpecialType] = useState<SectionType>('secao');
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);

  const titleInputRef = useRef<HTMLInputElement>(null);

  const updateSections = (rawSections: Section[]) => {
    const calculated = calculateSectionNumbers(rawSections);
    onChange({
      ...project,
      sections: calculated,
    });
  };

  const handleAddSection = (presetTitle?: string, presetLevel?: 1 | 2 | 3, presetType?: SectionType) => {
    const titleToAdd = presetTitle || newSectionTitle;

    if (!titleToAdd || !titleToAdd.trim()) {
      showError('Digite o nome do tópico antes de adicionar.');
      titleInputRef.current?.focus();
      return;
    }

    const level = presetLevel || selectedLevel;
    const type = presetType || specialType;

    const newSec: Section = {
      id: 'sec-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title: titleToAdd.trim(),
      level: level,
      type: type,
      order: project.sections.length + 1,
      content: `<p>Conteúdo da seção ${titleToAdd.trim()}...</p>`,
    };

    const newSections = [...project.sections, newSec];
    updateSections(newSections);

    if (!presetTitle) {
      setNewSectionTitle('');
    }
    
    showSuccess(`Tópico "${titleToAdd.trim()}" adicionado ao sumário!`);
    
    setTimeout(() => {
      titleInputRef.current?.focus();
    }, 50);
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
    showSuccess('Tópico removido.');
  };

  const handleStartEditing = (sec: Section) => {
    setEditingId(sec.id);
    setEditTitle(sec.title);
  };

  const handleSaveTitle = (id: string) => {
    if (!editTitle.trim()) {
      showError('O título não pode ser vazio.');
      return;
    }
    const updated = project.sections.map((s) =>
      s.id === id ? { ...s, title: editTitle.trim() } : s
    );
    updateSections(updated);
    setEditingId(null);
    showSuccess('Título atualizado.');
  };

  const handleImportSectionsFromAi = (parsedSections: Section[]) => {
    updateSections(parsedSections);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 text-white">
      {/* Header explanation */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
            <ListTree className="w-5 h-5 text-cyan-400" />
            2. Estrutura e Sumário Automático
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 mt-1">
            Adicione e organize os capítulos e subtópicos do seu trabalho. A numeração ABNT é gerada automaticamente.
          </p>
        </div>

        <Button
          onClick={() => setIsAiModalOpen(true)}
          className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white text-xs font-bold px-4 py-2 rounded-xl shadow-lg flex items-center gap-2 shrink-0"
        >
          <Sparkles className="w-4 h-4 text-cyan-200" />
          <span>Organizar com IA</span>
        </Button>
      </div>

      {/* Quick Add Presets */}
      <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl space-y-2">
        <span className="text-xs font-extrabold text-cyan-300 uppercase tracking-wide block">
          Atalhos Rápidos (Adicionar com 1 Clique):
        </span>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAddSection('INTRODUÇÃO', 1, 'introducao')}
            className="text-xs bg-white/10 border-white/20 text-white hover:bg-cyan-500/30 hover:border-cyan-400 h-7 rounded-lg"
          >
            + INTRODUÇÃO
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAddSection('OBJETIVOS', 1, 'secao')}
            className="text-xs bg-white/10 border-white/20 text-white hover:bg-cyan-500/30 hover:border-cyan-400 h-7 rounded-lg"
          >
            + OBJETIVOS
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAddSection('METODOLOGIA', 1, 'secao')}
            className="text-xs bg-white/10 border-white/20 text-white hover:bg-cyan-500/30 hover:border-cyan-400 h-7 rounded-lg"
          >
            + METODOLOGIA
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAddSection('DESENVOLVIMENTO', 1, 'secao')}
            className="text-xs bg-white/10 border-white/20 text-white hover:bg-cyan-500/30 hover:border-cyan-400 h-7 rounded-lg"
          >
            + DESENVOLVIMENTO
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleAddSection('CONSIDERAÇÕES FINAIS', 1, 'conclusao')}
            className="text-xs bg-white/10 border-white/20 text-white hover:bg-cyan-500/30 hover:border-cyan-400 h-7 rounded-lg"
          >
            + CONSIDERAÇÕES FINAIS
          </Button>
        </div>
      </div>

      {/* Form de Adicionar Tópico Personalizado */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-cyan-300">Adicionar Novo Tópico Personalizado</h3>

        {/* Nível Seletor */}
        <div className="space-y-1.5">
          <label className="text-xs text-slate-200 font-semibold block">
            Escolha a Hierarquia do Tópico:
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => { setSelectedLevel(1); setSpecialType('secao'); }}
              className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                selectedLevel === 1 && specialType === 'secao'
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200 shadow-md'
                  : 'bg-black/40 border-white/15 text-slate-300 hover:bg-white/10'
              }`}
            >
              Nível 1 (1. PRINCIPAL)
            </button>

            <button
              type="button"
              onClick={() => { setSelectedLevel(2); setSpecialType('subsecao'); }}
              className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                selectedLevel === 2
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200 shadow-md'
                  : 'bg-black/40 border-white/15 text-slate-300 hover:bg-white/10'
              }`}
            >
              Nível 2 (1.1 Subtópico)
            </button>

            <button
              type="button"
              onClick={() => { setSelectedLevel(3); setSpecialType('subsubsecao'); }}
              className={`p-2 rounded-xl text-xs font-bold border transition-all ${
                selectedLevel === 3
                  ? 'bg-cyan-500/30 border-cyan-400 text-cyan-200 shadow-md'
                  : 'bg-black/40 border-white/15 text-slate-300 hover:bg-white/10'
              }`}
            >
              Nível 3 (1.1.1 Sub-sub)
            </button>
          </div>
        </div>

        {/* Input Título + Botão de Adicionar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-1">
          <Input
            ref={titleInputRef}
            placeholder="Digite o título do tópico (ex: REVISÃO DA LITERATURA)"
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            className="flex-1 text-xs h-10 bg-black/60 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400 font-medium"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleAddSection();
              }
            }}
          />

          <Button
            onClick={() => handleAddSection()}
            className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-500 text-white shrink-0 text-xs font-bold h-10 px-5 rounded-xl shadow-lg shadow-cyan-500/20"
          >
            <Plus className="w-4 h-4 mr-1.5" />
            Adicionar ao Sumário
          </Button>
        </div>
      </div>

      {/* Lista da Estrutura do Sumário */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-sm font-bold text-cyan-300">
            Estrutura do Sumário ({project.sections.length} tópicos cadastrados)
          </h3>
          <span className="text-[11px] text-slate-300 hidden sm:inline-block">
            Use as setas para reordenar ou alterar recuos
          </span>
        </div>

        {project.sections.length === 0 ? (
          <div className="p-8 text-center bg-black/30 border border-dashed border-white/20 rounded-2xl space-y-2">
            <FileText className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-xs text-slate-300">Nenhum tópico cadastrado no sumário ainda.</p>
            <p className="text-[11px] text-slate-400">Use o campo acima ou clique em um dos atalhos rápidos para adicionar.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {project.sections.map((sec, idx) => {
              const indentClass =
                sec.level === 1
                  ? 'ml-0 font-bold bg-white/15 border-white/25 text-white'
                  : sec.level === 2
                  ? 'ml-3 sm:ml-6 font-semibold bg-white/10 border-white/15 text-slate-200'
                  : 'ml-6 sm:ml-12 font-normal bg-white/5 border-white/10 text-slate-300';

              return (
                <div
                  key={sec.id}
                  className={`flex items-center justify-between p-2.5 sm:p-3 rounded-xl border transition-all ${indentClass}`}
                >
                  {/* Number & Title */}
                  <div className="flex items-center space-x-2 flex-1 min-w-0 pr-2">
                    {sec.numbering && (
                      <span className="text-cyan-400 text-xs sm:text-sm font-mono shrink-0">
                        {sec.numbering}
                      </span>
                    )}

                    {editingId === sec.id ? (
                      <div className="flex items-center space-x-2 flex-1">
                        <Input
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="h-8 text-xs sm:text-sm bg-black/60 border-white/30 text-white"
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') handleSaveTitle(sec.id);
                          }}
                        />
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => handleSaveTitle(sec.id)}
                          className="h-8 w-8 text-emerald-400 hover:bg-emerald-500/20"
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                      </div>
                    ) : (
                      <span className="text-xs sm:text-sm truncate">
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
                      className="h-7 w-7 text-slate-300 hover:text-white disabled:opacity-30"
                      title="Diminuir nível"
                    >
                      <Outdent className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleLevelChange(idx, 1)}
                      disabled={sec.level >= 3}
                      className="h-7 w-7 text-slate-300 hover:text-white disabled:opacity-30"
                      title="Aumentar nível"
                    >
                      <Indent className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleMove(idx, 'up')}
                      disabled={idx === 0}
                      className="h-7 w-7 text-slate-300 hover:text-white disabled:opacity-30"
                      title="Mover para cima"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleMove(idx, 'down')}
                      disabled={idx === project.sections.length - 1}
                      className="h-7 w-7 text-slate-300 hover:text-white disabled:opacity-30"
                      title="Mover para baixo"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleStartEditing(sec)}
                      className="h-7 w-7 text-slate-300 hover:text-white"
                      title="Editar título"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => handleDeleteSection(sec.id)}
                      className="h-7 w-7 text-slate-400 hover:text-red-400"
                      title="Excluir tópico"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal de Importação com IA / Texto Bruto */}
      <AiImporterModal
        isOpen={isAiModalOpen}
        onClose={() => setIsAiModalOpen(false)}
        onImport={handleImportSectionsFromAi}
      />

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 gap-2">
        <Button variant="outline" size="sm" onClick={onBack} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
          ← Configuração
        </Button>

        <Button
          onClick={onNext}
          size="sm"
          className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs px-6 font-bold rounded-xl shadow-lg shadow-cyan-500/20"
        >
          Escrever Conteúdo →
        </Button>
      </div>
    </div>
  );
};