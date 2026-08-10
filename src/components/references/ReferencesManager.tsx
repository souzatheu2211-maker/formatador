import React, { useState } from 'react';
import { BookMarked, Plus, Trash2, Edit3 } from 'lucide-react';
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

    // Reset inputs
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
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <BookMarked className="w-5 h-5 text-indigo-600" />
          4. Referências Bibliográficas (NBR 6023)
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Cadastre os livros, artigos e sites consultados. O ABNT Fácil formatará os títulos em **negrito** e ordenará tudo alfabeticamente no final do documento.
        </p>
      </div>

      {/* Add Reference Form */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2">
          <h3 className="text-md font-semibold text-slate-800">
            Adicionar Nova Referência
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsManualMode(!isManualMode)}
            className="text-xs text-indigo-600 hover:bg-indigo-50"
          >
            {isManualMode ? 'Usar Formulário Guiado' : 'Inserir Referência Pronta (Manual)'}
          </Button>
        </div>

        {isManualMode ? (
          <div className="space-y-3">
            <Label>Digite a referência pronta em padrão ABNT</Label>
            <textarea
              className="w-full p-3 text-sm border border-slate-200 rounded-lg"
              rows={3}
              placeholder="Ex: SILVA, João. Metodologia Científica. São Paulo: Editora X, 2024."
              value={manualInput}
              onChange={(e) => setManualInput(e.target.value)}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2 md:col-span-2">
              <Label>Tipo de Documento</Label>
              <Select value={type} onValueChange={(val: ReferenceType) => setType(val)}>
                <SelectTrigger>
                  <SelectValue placeholder="Selecione o tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="livro">Livro</SelectItem>
                  <SelectItem value="artigo">Artigo de Revista / Periódico</SelectItem>
                  <SelectItem value="site">Site / Página da Web</SelectItem>
                  <SelectItem value="tese">Tese / Dissertação / Monografia</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Autor(es)</Label>
              <Input
                placeholder="Ex: SILVA, João Paulo da; SANTOS, Maria"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
              />
              <p className="text-[11px] text-slate-400">
                Formato recomendado: SOBRENOME, Nome do Autor
              </p>
            </div>

            <div className="space-y-2">
              <Label>Título Principal</Label>
              <Input
                placeholder="Ex: Metodologia da Pesquisa Científica"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Subtítulo (se houver)</Label>
              <Input
                placeholder="Ex: um guia de orientação"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
              />
            </div>

            {type === 'artigo' && (
              <div className="space-y-2 md:col-span-2">
                <Label>Nome da Revista / Periódico</Label>
                <Input
                  placeholder="Ex: Revista Brasileira de Educação"
                  value={journal}
                  onChange={(e) => setJournal(e.target.value)}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label>Cidade de Publicação</Label>
              <Input
                placeholder="Ex: São Paulo"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Editora</Label>
              <Input
                placeholder="Ex: Editora Acadêmica"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Ano de Publicação</Label>
              <Input
                placeholder="Ex: 2024"
                value={year}
                onChange={(e) => setYear(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>Edição (opcional)</Label>
              <Input
                placeholder="Ex: 2"
                value={edition}
                onChange={(e) => setEdition(e.target.value)}
              />
            </div>

            {type === 'site' && (
              <>
                <div className="space-y-2 md:col-span-2">
                  <Label>URL de Acesso</Label>
                  <Input
                    placeholder="Ex: https://www.exemplo.com.br/artigo"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                  />
                </div>
                <div className="space-y-2 md:col-span-2">
                  <Label>Data de Acesso</Label>
                  <Input
                    placeholder="Ex: 10 maio 2025"
                    value={accessDate}
                    onChange={(e) => setAccessDate(e.target.value)}
                  />
                </div>
              </>
            )}
          </div>
        )}

        <Button
          onClick={handleAddReference}
          className="bg-indigo-600 hover:bg-indigo-700 text-white w-full sm:w-auto"
        >
          <Plus className="w-4 h-4 mr-1" />
          Adicionar Referência
        </Button>
      </div>

      {/* List of Added References */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-4">
        <h3 className="text-md font-semibold text-slate-800 border-b border-slate-100 pb-2">
          Referências Cadastradas ({project.references.length})
        </h3>

        {project.references.length === 0 ? (
          <p className="text-sm text-slate-500 py-4 text-center">
            Nenhuma referência cadastrada ainda.
          </p>
        ) : (
          <div className="space-y-3">
            {project.references.map((ref, i) => (
              <div
                key={ref.id}
                className="p-3 bg-slate-50 border border-slate-200 rounded-lg flex items-start justify-between gap-4 text-sm font-serif"
              >
                <div className="space-y-1">
                  <span className="text-xs font-mono font-bold text-slate-400 mr-2">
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
                  className="text-slate-400 hover:text-red-600 shrink-0"
                  title="Remover referência"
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
        <Button variant="outline" onClick={onBack}>
          ← Voltar para Conteúdo
        </Button>

        <Button
          onClick={onNext}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8"
        >
          Avançar para Config. & Validador →
        </Button>
      </div>
    </div>
  );
};