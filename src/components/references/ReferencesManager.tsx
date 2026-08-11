import React, { useState } from 'react';
import { BookMarked, Plus, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AbntProject, ReferenceItem, ReferenceType } from '@/types/abnt';
import { formatAbntReference } from '@/lib/abnt/formatter';
import { showSuccess } from '@/utils/toast';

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
  const [type, setType] = useState<ReferenceType>('livro');
  const [author, setAuthor] = useState('');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [city, setCity] = useState('');
  const [publisher, setPublisher] = useState('');
  const [year, setYear] = useState('');
  const [edition, setEdition] = useState('');
  const [url, setUrl] = useState('');
  const [accessDate, setAccessDate] = useState('');
  const [journal, setJournal] = useState('');

  const [manualInput, setManualInput] = useState('');
  const [isManualMode, setIsManualMode] = useState(false);

  const handleAddReference = () => {
    if (isManualMode) {
      if (!manualInput.trim()) return;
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
      showSuccess('Referência manual adicionada!');
      return;
    }

    if (!author.trim() || !title.trim()) {
      return;
    }

    const newRef: ReferenceItem = {
      id: 'ref-' + Date.now(),
      type,
      author,
      title,
      subtitle,
      city,
      publisher,
      year,
      edition,
      url,
      accessDate,
      journal,
    };

    onChange({
      ...project,
      references: [...project.references, newRef],
    });

    setAuthor('');
    setTitle('');
    setSubtitle('');
    setCity('');
    setPublisher('');
    setYear('');
    setEdition('');
    setUrl('');
    setJournal('');
    showSuccess('Referência bibliográfica adicionada!');
  };

  const handleRemoveReference = (id: string) => {
    onChange({
      ...project,
      references: project.references.filter((r) => r.id !== id),
    });
    showSuccess('Referência removida.');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12 text-white">
      {/* Header */}
      <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-cyan-400" />
          4. Referências Bibliográficas (NBR 6023)
        </h2>
        <p className="text-sm text-slate-200 mt-1">
          Cadastre os livros, artigos e sites consultados.
        </p>
      </div>

      {/* Add Reference Form */}
      <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <h3 className="text-md font-bold text-cyan-300">
            Adicionar Nova Referência
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsManualMode(!isManualMode)}
            className="text-xs text-cyan-300 hover:bg-white/10 font-bold"
          >
            {isManualMode ? 'Usar Formulário Guiado' : 'Inserir Pronta (Manual)'}
          </Button>
        </div>

        {isManualMode ? (
          <div className="space-y-3">
            <Label className="text-xs text-slate-200">Digite a referência pronta em padrão ABNT</Label>
            <textarea
              className="w-full p-3 text-sm bg-black/40 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-cyan-400"
              rows={3}
              placeholder="Ex: SILVA, João. Metodologia Científica. São Paulo: Editora X, 2024."
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label className="text-xs text-slate-200">Tipo de Documento</Label>
              <Select value={type} onValueChange={(val: ReferenceType) => setType(val)}>
                <SelectTrigger className="bg-black/40 border-white/20 text-white text-xs">
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/20 text-white">
                  <SelectItem value="livro">Livro</SelectItem>
                  <SelectItem value="artigo">Artigo de Revista / Periódico</SelectItem>
                  <SelectItem value="site">Site / Página da Web</SelectItem>
                  <SelectItem value="tese">Tese / Dissertação / Monografia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label className="text-xs text-slate-200">Autor(es)</Label>
              <Input
                placeholder="Ex: SILVA, João Paulo da"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                className="bg-black/40 border-white/20 text-white text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-slate-200">Título Principal</Label>
              <Input
                placeholder="Ex: Metodologia da Pesquisa Científica"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="bg-black/40 border-white/20 text-white text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-slate-200">Subtítulo (se houver)</Label>
              <Input
                placeholder="Ex: um guia de orientação"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className="bg-black/40 border-white/20 text-white text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-slate-200">Cidade de Publicação</Label>
              <Input
                placeholder="Ex: São Paulo"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="bg-black/40 border-white/20 text-white text-xs"
              />
            </div>

            <div className="space-y-2">
              <Label className="text-xs text-slate-200">Ano</Label>
              <Input
                placeholder="Ex: 2026"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="bg-black/40 border-white/20 text-white text-xs"
              />
            </div>
          </div>
        )}

        <Button
          onClick={handleAddReference}
          className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl"
        >
          <Plus className="w-4 h-4 mr-1" />
          Adicionar Referência
        </Button>
      </div>

      {/* List of Added References */}
      <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20 shadow-xl space-y-4">
        <h3 className="text-md font-bold text-cyan-300 border-b border-white/10 pb-2">
          Referências Cadastradas ({project.references.length})
        </h3>

        {project.references.length === 0 ? (
          <p className="text-sm text-slate-300 py-4 text-center">
            Nenhuma referência cadastrada ainda.
          </p>
        ) : (
          <div className="space-y-3">
            {project.references.map((ref, i) => (
              <div
                key={ref.id}
                className="p-3 bg-black/40 border border-white/15 rounded-xl flex items-start justify-between gap-4 text-sm font-serif"
              >
                <div className="space-y-1 text-slate-100">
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
                  className="text-slate-400 hover:text-red-400 shrink-0"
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