import React, { useState } from 'react';
import {
  FileEdit,
  Bold,
  Italic,
  Underline,
  Quote,
  Image as ImageIcon,
  Table as TableIcon,
  AlignLeft,
  AlignCenter,
  AlignJustify,
  List,
  ListOrdered
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AbntProject, Section } from '@/types/abnt';
import { showSuccess } from '@/utils/toast';

interface ContentEditorProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
  onNext: () => void;
  onBack: () => void;
}

export const ContentEditor: React.FC<ContentEditorProps> = ({
  project,
  onChange,
  onNext,
  onBack,
}) => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(
    project.sections[0]?.id || ''
  );

  // Dialog states for Image insertion
  const [isImgModalOpen, setIsImgModalOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState('');
  const [imgCaption, setImgCaption] = useState('');
  const [imgSource, setImgSource] = useState('Elaborado pelo autor');

  // Dialog states for Table insertion
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [tableTitle, setTableTitle] = useState('');
  const [tableSource, setTableSource] = useState('Elaborado pelo autor');
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  const currentSection =
    project.sections.find((s) => s.id === selectedSectionId) || project.sections[0];

  const handleUpdateSectionContent = (content: string) => {
    if (!currentSection) return;
    const updatedSections = project.sections.map((s) =>
      s.id === currentSection.id ? { ...s, content } : s
    );
    onChange({
      ...project,
      sections: updatedSections,
    });
  };

  // Helper formatting shortcuts
  const handleInsertHtml = (snippet: string) => {
    if (!currentSection) return;
    const newContent = (currentSection.content || '') + snippet;
    handleUpdateSectionContent(newContent);
  };

  const handleInsertLongQuote = () => {
    const quoteHtml = `<div class="abnt-long-quote my-4 pl-12 text-sm italic border-l-2 border-indigo-300 py-1" style="margin-left: 4cm; font-size: 10pt; line-height: 1.0;"><p>Citação longa direta com mais de três linhas... (AUTOR, Ano, p. X)</p></div>`;
    handleInsertHtml(quoteHtml);
    showSuccess('Bloco de Citação Longa (ABNT recuo 4cm, fonte 10, simples) inserido!');
  };

  const handleInsertImage = () => {
    if (!imgUrl.trim()) return;
    const figNum = Math.floor(Math.random() * 10) + 1;
    const imgHtml = `
      <div class="my-6 text-center space-y-2 bg-slate-50 p-4 rounded border border-slate-200">
        <p class="text-xs font-bold text-slate-700">Figura ${figNum} – ${imgCaption || 'Título da imagem'}</p>
        <img src="${imgUrl}" alt="${imgCaption}" class="max-h-80 mx-auto object-contain rounded my-2" />
        <p class="text-xs text-slate-500 italic">Fonte: ${imgSource || 'Elaborado pelo autor'}.</p>
      </div>
    `;
    handleInsertHtml(imgHtml);
    setIsImgModalOpen(false);
    setImgUrl('');
    setImgCaption('');
    showSuccess('Imagem e legenda ABNT inseridas!');
  };

  const handleInsertTable = () => {
    const tabNum = Math.floor(Math.random() * 5) + 1;
    let tableRowsHtml = '';
    for (let r = 0; r < tableRows; r++) {
      let colsHtml = '';
      for (let c = 0; c < tableCols; c++) {
        colsHtml += `<td class="border border-slate-300 p-2 text-xs">${r === 0 ? `Cabeçalho ${c + 1}` : `Dado ${r},${c + 1}`}</td>`;
      }
      tableRowsHtml += `<tr>${colsHtml}</tr>`;
    }

    const tableHtml = `
      <div class="my-6 text-center space-y-2">
        <p class="text-xs font-bold text-slate-700 text-left">Tabela ${tabNum} – ${tableTitle || 'Distribuição dos dados'}</p>
        <table class="w-full border-collapse border border-slate-300 my-2 text-left">
          <tbody>${tableRowsHtml}</tbody>
        </table>
        <p class="text-xs text-slate-500 italic text-left">Fonte: ${tableSource || 'Elaborado pelo autor'}.</p>
      </div>
    `;

    handleInsertHtml(tableHtml);
    setIsTableModalOpen(false);
    setTableTitle('');
    showSuccess('Tabela ABNT inserida!');
  };

  if (!currentSection) {
    return (
      <div className="p-8 text-center text-slate-500">
        Nenhuma seção encontrada. Adicione uma na Etapa 2.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <FileEdit className="w-5 h-5 text-indigo-600" />
          3. Redação e Conteúdo das Seções
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Selecione a seção no painel esquerdo e digite ou cole o seu texto. A formatação ABNT (recuos de parágrafo e fontes) será aplicada automaticamente.
        </p>
      </div>

      {/* Main split view: Section Tree on left, Editor on right */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left Sidebar: Sections List */}
        <div className="lg:col-span-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
            Sumário / Seções
          </h3>
          <div className="space-y-1">
            {project.sections.map((sec) => {
              const isSelected = sec.id === currentSection.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setSelectedSectionId(sec.id)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-indigo-600 text-white shadow-xs font-semibold'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate">
                    {sec.numbering ? `${sec.numbering} ` : ''}
                    {sec.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Section Content Editor */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col min-h-[500px]">
          
          {/* Section title banner */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-bold text-indigo-600">
                {currentSection.numbering || 'Seção'}
              </span>
              <h3 className="text-md font-bold text-slate-900">
                {currentSection.title}
              </h3>
            </div>
            <span className="text-xs text-slate-500">Formatação ABNT Ativa</span>
          </div>

          {/* Quick ABNT Formatting Toolbar */}
          <div className="p-2 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center gap-1">
            <Button
              variant="outline"
              size="sm"
              onClick={handleInsertLongQuote}
              className="text-xs bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50 font-semibold"
              title="Citação direta longa (+3 linhas): Recuo 4cm, tamanho 10pt, espaçamento simples"
            >
              <Quote className="w-3.5 h-3.5 mr-1 text-indigo-600" />
              + Citação Longa (4cm)
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsImgModalOpen(true)}
              className="text-xs bg-white text-slate-700 hover:bg-slate-50"
            >
              <ImageIcon className="w-3.5 h-3.5 mr-1" />
              + Inserir Imagem
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTableModalOpen(true)}
              className="text-xs bg-white text-slate-700 hover:bg-slate-50"
            >
              <TableIcon className="w-3.5 h-3.5 mr-1" />
              + Inserir Tabela
            </Button>

            <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

            {/* General helper text insertions */}
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-600"
              onClick={() => handleInsertHtml('<b>texto em negrito</b>')}
              title="Negrito"
            >
              <Bold className="w-3.5 h-3.5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-600"
              onClick={() => handleInsertHtml('<i>texto em itálico</i>')}
              title="Itálico"
            >
              <Italic className="w-3.5 h-3.5" />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-600"
              onClick={() => handleInsertHtml('<u>texto sublinhado</u>')}
              title="Sublinhado"
            >
              <Underline className="w-3.5 h-3.5" />
            </Button>

            <div className="h-4 w-px bg-slate-300 mx-1 hidden sm:block" />

            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8 text-slate-600"
              onClick={() => handleInsertHtml('<p>Novo parágrafo justificado...</p>')}
              title="Novo Parágrafo"
            >
              <AlignJustify className="w-3.5 h-3.5" />
            </Button>
          </div>

          {/* Main textarea content */}
          <div className="p-4 flex-1 flex flex-col">
            <textarea
              className="w-full flex-1 min-h-[350px] p-4 font-serif text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
              value={currentSection.content}
              onChange={(e) => handleUpdateSectionContent(e.target.value)}
              placeholder="Cole ou digite o conteúdo desta seção..."
            />
            <p className="text-xs text-slate-400 mt-2">
              Dica: Você pode usar HTML simples ou apenas colar seu texto corrido. O documento formatará os parágrafos com recuo ABNT de 1,25 cm.
            </p>
          </div>
        </div>
      </div>

      {/* Image Modal */}
      <Dialog open={isImgModalOpen} onOpenChange={setIsImgModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inserir Imagem com Legenda ABNT</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>URL da Imagem</Label>
              <Input
                placeholder="https://exemplo.com/imagem.jpg"
                value={imgUrl}
                onChange={(e) => setImgUrl(e.target.value)}
              />
            </div>
            <div>
              <Label>Legenda / Título da Figura</Label>
              <Input
                placeholder="Ex: Organograma da empresa"
                value={imgCaption}
                onChange={(e) => setImgCaption(e.target.value)}
              />
            </div>
            <div>
              <Label>Fonte</Label>
              <Input
                placeholder="Ex: Elaborado pelo autor (2025)"
                value={imgSource}
                onChange={(e) => setImgSource(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsImgModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleInsertImage} className="bg-indigo-600 text-white">
              Inserir Figura
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Table Modal */}
      <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Inserir Tabela Acadêmica</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <Label>Título da Tabela</Label>
              <Input
                placeholder="Ex: Perfil dos entrevistados"
                value={tableTitle}
                onChange={(e) => setTableTitle(e.target.value)}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Número de Linhas</Label>
                <Input
                  type="number"
                  min="1"
                  max="20"
                  value={tableRows}
                  onChange={(e) => setTableRows(parseInt(e.target.value) || 2)}
                />
              </div>
              <div>
                <Label>Número de Colunas</Label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={tableCols}
                  onChange={(e) => setTableCols(parseInt(e.target.value) || 2)}
                />
              </div>
            </div>
            <div>
              <Label>Fonte</Label>
              <Input
                placeholder="Ex: Dados da pesquisa (2025)"
                value={tableSource}
                onChange={(e) => setTableSource(e.target.value)}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsTableModalOpen(false)}>
              Cancelar
            </Button>
            <Button onClick={handleInsertTable} className="bg-indigo-600 text-white">
              Inserir Tabela
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          ← Voltar para Estrutura
        </Button>

        <Button
          onClick={onNext}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-8"
        >
          Avançar para Referências →
        </Button>
      </div>
    </div>
  );
};