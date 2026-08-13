import React, { useState } from 'react';
import { BookMarked, Plus, Trash2, Clipboard } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { AbntProject, ReferenceItem } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { showSuccess, showError } from '@/utils/toast';

interface ReferencesManagerProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ReferencesManager: React.FC<ReferencesManagerProps> = ({
  project,
  onChange,
  onNext,
  onBack,
}) => {
  const [manualInput, setManualInput] = useState('');

  const handleAddReference = () => {
    if (!manualInput.trim()) {
      showError('Digite ou cole o texto da referência antes de adicionar.');
      return;
    }

    const newRef: ReferenceItem = {
      id: 'ref-' + Date.now(),
      type: 'outro',
      author: '',
      title: '',
      city: '',
      year: '',
      manualReference: manualInput.trim(),
    };

    onChange({
      ...project,
      references: [...project.references, newRef],
    });

    setManualInput('');
    showSuccess('Referência bibliográfica adicionada!');
  };

  const handlePasteFromClipboard = async () => {
    try {
      const textFromClipboard = await navigator.clipboard.readText();
      if (textFromClipboard) {
        setManualInput((prev) => (prev ? `${prev}\n${textFromClipboard}` : textFromClipboard));
        showSuccess('Texto da referência colado!');
      } else {
        showError('A área de transferência está vazia.');
      }
    } catch (err) {
      showError('Use Ctrl+V para colar na caixa de texto.');
    }
  };

  const handleRemoveReference = (id: string) => {
    onChange({
      ...project,
      references: project.references.filter((r) => r.id !== id),
    });
    showSuccess('Referência removida.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 text-white">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl">
        <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-cyan-400" />
          4. Referências Bibliográficas (NBR 6023)
        </h2>
        <p className="text-xs sm:text-sm text-slate-200 mt-1">
          Digite ou cole suas referências já formatadas ou copiadas dos sites/livros.
        </p>
      </div>

      {/* Add Reference Form - Simplified Direct Manual Input */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-sm font-bold text-cyan-300">
            Adicionar Nova Referência
          </h3>

          <Button
            variant="outline"
            size="sm"
            onClick={handlePasteFromClipboard}
            className="text-xs bg-gradient-to-r from-cyan-600/40 to-blue-600/40 text-cyan-200 border-cyan-400/50 hover:from-cyan-500/50 font-extrabold h-8 px-3 rounded-xl shadow-md"
          >
            <Clipboard className="w-3.5 h-3.5 mr-1.5 text-cyan-300" />
            Colar Texto
          </Button>
        </div>

        <div className="space-y-2">
          <Label className="text-xs text-slate-200 font-semibold">
            Digite ou cole a referência pronta:
          </Label>
          <textarea
            className="w-full p-3 text-xs sm:text-sm bg-black/50 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-cyan-400 focus:outline-none placeholder-slate-400 font-serif leading-relaxed"
            rows={3}
            placeholder="Ex: SILVA, João Paulo da. Metodologia Científica Aplicada à Saúde. 2. ed. São Paulo: Editora Acadêmica, 2024."
            value={manualInput}
            onChange={(e) => setManualInput(e.target.value)}
          />
        </div>

        <Button
          onClick={handleAddReference}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl h-9 px-4 shadow-lg shadow-cyan-500/20"
        >
          <Plus className="w-4 h-4 mr-1.5" />
          Adicionar Referência à Lista
        </Button>
      </div>

      {/* List of Added References */}
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-cyan-300 border-b border-white/10 pb-2">
          Referências Cadastradas ({project.references.length})
        </h3>

        {project.references.length === 0 ? (
          <p className="text-xs text-slate-300 py-6 text-center italic">
            Nenhuma referência cadastrada no momento.
          </p>
        ) : (
          <div className="space-y-2.5">
            {project.references.map((ref, i) => (
              <div
                key={ref.id}
                className="p-3 bg-black/40 border border-white/15 rounded-xl flex items-start justify-between gap-4 text-xs sm:text-sm font-serif"
              >
                <div className="space-y-1 text-slate-100 flex-1">
                  <span className="text-xs font-mono font-bold text-cyan-400 mr-2">
                    [{i + 1}]
                  </span>
                  <span
                    dangerouslySetInnerHTML={{
                      __html: formatAbntReference(ref).replace(/\*\*(.*?)\*\*/g, '<b>$1</b>'),
                    }}
                  />
                </div>

                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleRemoveReference(ref.id)}
                  className="text-slate-400 hover:text-red-400 shrink-0 h-8 w-8"
                  title="Excluir referência"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" size="sm" onClick={onBack} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
          ← Conteúdo
        </Button>

        <Button
          onClick={onNext}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs px-6 rounded-xl shadow-lg shadow-cyan-500/20"
        >
          Validação & Prévia →
        </Button>
      </div>
    </div>
  );
};