import React, { useState } from 'react';
import { ListTree, Plus, ArrowUp, ArrowDown, Indent, Outdent, Trash2, Edit2, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AbntProject, Section, SectionType } from '@/types/abnt';
import { calculateSectionNumbers } from '@/lib/abnt/formatter';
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
  const [newSectionType, setNewSectionType] = useState<string>('TOPICO');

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
    let type: SectionType = 'secao';

    if (newSectionType === 'INTRODUÇÃO') {
      type = 'introducao';
      level = 1;
    } else if (newSectionType === 'TOPICO') {
      type = 'secao';
      level = 1;
    } else if (newSectionType === 'SUBTOPICO') {
      type = 'subsecao';
      level = 2;
    } else if (newSectionType === 'CONSIDERAÇÕES FINAIS') {
      type = 'conclusao';
      level = 1;
    } else if (newSectionType === 'ANEXO') {
      type = 'anexo';
      level = 1;
    } else if (newSectionType === 'REFERENCIAS') {
      type = 'referencias';
      level = 1;
    }

    const newSec: Section = {
      id: 'sec-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
      title: newSectionTitle.trim(),
      level: level,
      type: type,
      order: project.sections.length + 1,
      content: `<p>Conteúdo da seção ${newSectionTitle}...</p>`,
    };

    updateSections([...project.sections, newSec]);
    setNewSectionTitle('');
    showSuccess('Tópico adicionado com sucesso!');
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
    const updated = project.sections.map((s) =>
      s.id === id ? { ...s, title: editTitle } : s
    );
    updateSections(updated);
    setEditingId(null);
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
            Adicione quantos tópicos e subtópicos precisar. Sem limite de quantidade!
          </p>
        </div>
      </div>

      {/* Add New Section Controls */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-cyan-300">Adicionar Novo Tópico ou Subtópico</h3>
        <div className="flex flex-col sm:flex-row items-center gap-3">
          <Input
            placeholder="Nome do tópico (ex: REVISÃO DE LITERATURA)"
            value={newSectionTitle}
            onChange={(e) => setNewSectionTitle(e.target.value)}
            className="flex-1 text-xs bg-black/40 border-white/20 text-white placeholder-slate-400 focus:ring-2 focus:ring-cyan-400"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleAddSection();
            }}
          />

          <Select
            value={newSectionType}
            onValueChange={(val: string) => setNewSectionType(val)}
          >
            <SelectTrigger className="w-full sm:w-52 text-xs bg-black/40 border-white/20 text-white font-bold">
              <SelectValue placeholder="Tipo de Tópico" />
            </SelectTrigger>
            <SelectContent className="bg-slate-900 border-white/20 text-white font-bold">
              <SelectItem value="INTRODUÇÃO">INTRODUÇÃO</SelectItem>
              <SelectItem value="TOPICO">TOPICO</SelectItem>
              <SelectItem value="SUBTOPICO">SUBTOPICO</SelectItem>
              <SelectItem value="CONSIDERAÇÕES FINAIS">CONSIDERAÇÕES FINAIS</SelectItem>
              <SelectItem value="ANEXO">ANEXO</SelectItem>
              <SelectItem value="REFERENCIAS">REFERENCIAS</SelectItem>
            </SelectContent>
          </Select>

          <Button
            onClick={handleAddSection}
            className="w-full sm:w-auto bg-cyan-600 hover:bg-cyan-500 text-white shrink-0 text-xs font-bold rounded-xl"
          >
            <Plus className="w-4 h-4 mr-1" />
            Adicionar Tópico
          </Button>
        </div>
      </div>

      {/* Sections Tree List */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-sm font-bold text-cyan-300">
            Estrutura do Sumário ({project.sections.length} tópicos cadastrados)
          </h3>
          <span className="text-[11px] text-slate-300 hidden sm:inline-block">
            Use as setas para reordenar ou alterar recuos
          </span>
        </div>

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
                      />
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => handleSaveTitle(sec.id)}
                        className="h-8 w-8 text-emerald-400"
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
                    className="h-7 w-7 text-slate-300 hover:text-white"
                    title="Diminuir nível"
                  >
                    <Outdent className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleLevelChange(idx, 1)}
                    disabled={sec.level >= 3}
                    className="h-7 w-7 text-slate-300 hover:text-white"
                    title="Aumentar nível"
                  >
                    <Indent className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleMove(idx, 'up')}
                    disabled={idx === 0}
                    className="h-7 w-7 text-slate-300 hover:text-white"
                    title="Mover para cima"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </Button>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleMove(idx, 'down')}
                    disabled={idx === project.sections.length - 1}
                    className="h-7 w-7 text-slate-300 hover:text-white"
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
      </div>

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