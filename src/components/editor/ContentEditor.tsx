import React, { useState } from 'react';
import {
  FileEdit,
  Quote,
  Image as ImageIcon,
  Table as TableIcon,
  Bold,
  Italic,
  Underline,
  Upload,
  AlignJustify
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { AbntProject } from '@/types/abnt';
import { showSuccess, showError } from '@/utils/toast';

interface ContentEditorProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
  onNext: () => void;
  onBack: () => void;
}

/**
 * Converts stored HTML into clean plain text for editing inside <textarea>
 */
function htmlToPlainText(html: string): string {
  if (!html) return '';
  let text = html;
  // Replace long quote blocks with simple markers
  text = text.replace(/<div class="abnt-long-quote[^"]*">([\s\S]*?)<\/div>/gi, (_, inner) => {
    const cleanQuote = inner.replace(/<[^>]+>/g, '').trim();
    return `\n\n[CITAÇÃO LONGA: ${cleanQuote}]\n\n`;
  });
  // Replace paragraph ends with newlines
  text = text.replace(/<\/p>/gi, '\n\n');
  // Strip all remaining HTML tags
  text = text.replace(/<[^>]+>/g, '');
  // Fix multiple consecutive newlines
  return text.replace(/\n{3,}/g, '\n\n').trim();
}

/**
 * Converts edited plain text back into clean HTML paragraph markup
 */
function plainTextToHtml(text: string): string {
  if (!text) return '';
  const blocks = text.split(/\n{2,}/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';

      // Preserve long quote blocks
      const longQuoteMatch = trimmed.match(/^\[CITAÇÃO LONGA:\s*([\s\S]+)\]$/i);
      if (longQuoteMatch) {
        const quoteContent = longQuoteMatch[1];
        return `<div class="abnt-long-quote my-4 text-xs italic" style="margin-left: 4cm; font-size: 10pt; line-height: 1.0; font-style: italic;"><p>${quoteContent}</p></div>`;
      }

      // Standard paragraph
      return `<p>${trimmed}</p>`;
    })
    .filter(Boolean)
    .join('');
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

  // Long Quote Modal state
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteText, setQuoteText] = useState('');
  const [quoteAuthor, setQuoteAuthor] = useState('');
  const [quoteYear, setQuoteYear] = useState('');
  const [quotePage, setQuotePage] = useState('');

  // Image Modal state (URL or File upload)
  const [isImgModalOpen, setIsImgModalOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState('');
  const [imgCaption, setImgCaption] = useState('');
  const [imgSource, setImgSource] = useState('Elaborado pelo autor');

  // Table Modal state
  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [tableTitle, setTableTitle] = useState('');
  const [tableSource, setTableSource] = useState('Elaborado pelo autor');
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  const currentSection =
    project.sections.find((s) => s.id === selectedSectionId) || project.sections[0];

  const handleUpdateSectionRawContent = (rawText: string) => {
    if (!currentSection) return;
    const htmlContent = plainTextToHtml(rawText);
    const updatedSections = project.sections.map((s) =>
      s.id === currentSection.id ? { ...s, content: htmlContent } : s
    );
    onChange({
      ...project,
      sections: updatedSections,
    });
  };

  // Dedicated Long Quote Insertion via Modal
  const handleInsertLongQuoteFromModal = () => {
    if (!quoteText.trim()) {
      showError('Digite o texto da citação.');
      return;
    }

    const citationRef = quoteAuthor.trim()
      ? ` (${quoteAuthor.toUpperCase()}${quoteYear ? `, ${quoteYear}` : ''}${quotePage ? `, p. ${quotePage}` : ''})`
      : '';

    const quoteBlock = `\n\n[CITAÇÃO LONGA: "${quoteText.trim()}"${citationRef}]\n\n`;
    const currentPlain = htmlToPlainText(currentSection.content || '');
    handleUpdateSectionRawContent(currentPlain + quoteBlock);

    setIsQuoteModalOpen(false);
    setQuoteText('');
    setQuoteAuthor('');
    setQuoteYear('');
    setQuotePage('');
    showSuccess('Citação longa inserida com recuo ABNT de 4cm e fonte 10!');
  };

  // Local File Upload for Images
  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setImgUrl(dataUrl);
        showSuccess('Imagem carregada do seu dispositivo!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInsertImage = () => {
    if (!imgUrl) {
      showError('Selecione um arquivo de imagem ou insira a URL.');
      return;
    }

    const figNum = Math.floor(Math.random() * 10) + 1;
    const imgHtml = `
      <div class="my-6 text-center space-y-2 bg-slate-50 p-4 rounded border border-slate-200">
        <p class="text-xs font-bold text-slate-700">Figura ${figNum} – ${imgCaption || 'Título da imagem'}</p>
        <img src="${imgUrl}" alt="${imgCaption}" class="max-h-80 mx-auto object-contain rounded my-2" />
        <p class="text-xs text-slate-500 italic">Fonte: ${imgSource || 'Elaborado pelo autor'}.</p>
      </div>
    `;

    const updatedSections = project.sections.map((s) =>
      s.id === currentSection.id ? { ...s, content: (s.content || '') + imgHtml } : s
    );
    onChange({ ...project, sections: updatedSections });

    setIsImgModalOpen(false);
    setImgUrl('');
    setImgCaption('');
    showSuccess('Figura e legenda ABNT inseridas!');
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

    const updatedSections = project.sections.map((s) =>
      s.id === currentSection.id ? { ...s, content: (s.content || '') + tableHtml } : s
    );
    onChange({ ...project, sections: updatedSections });

    setIsTableModalOpen(false);
    setTableTitle('');
    showSuccess('Tabela ABNT inserida!');
  };

  if (!currentSection) {
    return (
      <div className="p-8 text-center text-slate-500 text-xs">
        Nenhuma seção encontrada. Adicione uma na Etapa 2.
      </div>
    );
  }

  const plainTextContent = htmlToPlainText(currentSection.content || '');

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white p-4 sm:p-6 rounded-xl border border-slate-200 shadow-sm">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
          <FileEdit className="w-5 h-5 text-indigo-600" />
          3. Redação e Conteúdo dos Capítulos
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 mt-1">
          Digite ou edite o texto limpo de cada capítulo. A formatação ABNT (recuo de parágrafos de 1,25cm, fontes e espaçamentos) é aplicada automaticamente no documento.
        </p>
      </div>

      {/* Main split view: Section Tree on left, Editor on right */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left Sidebar: Sections List */}
        <div className="lg:col-span-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 px-2 mb-2">
            Sumário / Capítulos
          </h3>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1 pb-2 lg:pb-0">
            {project.sections.map((sec) => {
              const isSelected = sec.id === currentSection.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setSelectedSectionId(sec.id)}
                  className={`min-w-[140px] lg:min-w-0 text-left px-3 py-2 rounded-lg text-xs font-medium transition-all flex items-center justify-between shrink-0 lg:shrink ${
                    isSelected
                      ? 'bg-indigo-600 text-white font-semibold'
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
        <div className="lg:col-span-3 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col min-h-[450px]">
          
          {/* Section title banner */}
          <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-bold text-indigo-600">
                {currentSection.numbering || 'Seção'}
              </span>
              <h3 className="text-sm sm:text-md font-bold text-slate-900 truncate">
                {currentSection.title}
              </h3>
            </div>
            <span className="text-[11px] text-slate-500 hidden sm:inline-block">Formatação ABNT Ativa</span>
          </div>

          {/* Quick ABNT Formatting Toolbar */}
          <div className="p-2 bg-slate-100 border-b border-slate-200 flex flex-wrap items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsQuoteModalOpen(true)}
              className="text-xs bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-50 font-semibold"
              title="Abrir modal para inserir citação longa (+3 linhas) com recuo ABNT de 4cm"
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
              + Inserir Figura / Imagem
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
          </div>

          {/* Clean plain text editor without raw HTML tags */}
          <div className="p-4 flex-1 flex flex-col">
            <textarea
              className="w-full flex-1 min-h-[300px] p-4 font-serif text-xs sm:text-sm border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed"
              value={plainTextContent}
              onChange={(e) => handleUpdateSectionRawContent(e.target.value)}
              placeholder="Digite ou cole aqui o texto limpo do capítulo..."
            />
            <p className="text-[11px] text-slate-400 mt-2">
              Os parágrafos separados por linha em branco receberão automaticamente recuo ABNT de 1,25 cm e espaçamento de 1,5 linhas na prévia e no PDF.
            </p>
          </div>
        </div>
      </div>

      {/* Modal for Dedicated Citação Longa (ABNT Recuo 4cm, tamanho 10pt) */}
      <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Quote className="w-4 h-4 text-indigo-600" />
              Inserir Citação Direta Longa (+3 Linhas)
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              A ABNT exige que citações com mais de 3 linhas fiquem em bloco separado com recuo de 4 cm à esquerda, tamanho de fonte 10pt e espaçamento simples.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div>
              <Label className="text-xs font-semibold">Texto da Citação</Label>
              <textarea
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                placeholder="Cole aqui o trecho exato do autor..."
                className="w-full p-2.5 text-xs border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                rows={4}
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-1">
                <Label className="text-[11px]">Sobrenome Autor</Label>
                <Input
                  placeholder="SILVA"
                  value={quoteAuthor}
                  onChange={(e) => setQuoteAuthor(e.target.value)}
                  className="text-xs"
                />
              </div>

              <div className="col-span-1">
                <Label className="text-[11px]">Ano</Label>
                <Input
                  placeholder="2024"
                  value={quoteYear}
                  onChange={(e) => setQuoteYear(e.target.value)}
                  className="text-xs"
                />
              </div>

              <div className="col-span-1">
                <Label className="text-[11px]">Página</Label>
                <Input
                  placeholder="45"
                  value={quotePage}
                  onChange={(e) => setQuotePage(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsQuoteModalOpen(false)} className="text-xs">
              Cancelar
            </Button>
            <Button size="sm" onClick={handleInsertLongQuoteFromModal} className="bg-indigo-600 text-white text-xs">
              Inserir Citação ABNT
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Image / Figure Modal with Local File Upload */}
      <Dialog open={isImgModalOpen} onOpenChange={setIsImgModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Inserir Imagem / Figura</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <Label className="text-xs font-semibold">Escolher do Dispositivo (Celular / Computador)</Label>
              <div className="mt-1 flex items-center gap-2">
                <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 flex items-center gap-1.5">
                  <Upload className="w-3.5 h-3.5 text-indigo-600" />
                  Selecionar Arquivo
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleLocalImageUpload}
                  />
                </label>
                <span className="text-[11px] text-slate-500 truncate max-w-[180px]">
                  {imgUrl ? 'Imagem carregada!' : 'Nenhum arquivo selecionado'}
                </span>
              </div>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-2 text-[10px] text-slate-400 uppercase font-semibold">ou cole a URL</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <div>
              <Label className="text-xs">URL da Imagem</Label>
              <Input
                placeholder="https://exemplo.com/imagem.jpg"
                value={imgUrl}
                onChange={(e) => setImgUrl(e.target.value)}
                className="text-xs"
              />
            </div>

            <div>
              <Label className="text-xs">Legenda / Título da Figura</Label>
              <Input
                placeholder="Ex: Organograma estrutural da empresa"
                value={imgCaption}
                onChange={(e) => setImgCaption(e.target.value)}
                className="text-xs"
              />
            </div>

            <div>
              <Label className="text-xs">Fonte da Figura</Label>
              <Input
                placeholder="Ex: Elaborado pelo autor (2025)"
                value={imgSource}
                onChange={(e) => setImgSource(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsImgModalOpen(false)} className="text-xs">
              Cancelar
            </Button>
            <Button size="sm" onClick={handleInsertImage} className="bg-indigo-600 text-white text-xs">
              Inserir Figura
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Table Modal */}
      <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-base font-bold">Inserir Tabela Acadêmica</DialogTitle>
          </DialogHeader>

          <div className="space-y-4 py-2">
            <div>
              <Label className="text-xs">Título da Tabela</Label>
              <Input
                placeholder="Ex: Distribuição dos entrevistados"
                value={tableTitle}
                onChange={(e) => setTableTitle(e.target.value)}
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs">Linhas</Label>
                <Input
                  type="number"
                  min="1"
                  max="20"
                  value={tableRows}
                  onChange={(e) => setTableRows(parseInt(e.target.value) || 2)}
                  className="text-xs"
                />
              </div>
              <div>
                <Label className="text-xs">Colunas</Label>
                <Input
                  type="number"
                  min="1"
                  max="10"
                  value={tableCols}
                  onChange={(e) => setTableCols(parseInt(e.target.value) || 2)}
                  className="text-xs"
                />
              </div>
            </div>

            <div>
              <Label className="text-xs">Fonte da Tabela</Label>
              <Input
                placeholder="Ex: Dados da pesquisa (2025)"
                value={tableSource}
                onChange={(e) => setTableSource(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsTableModalOpen(false)} className="text-xs">
              Cancelar
            </Button>
            <Button size="sm" onClick={handleInsertTable} className="bg-indigo-600 text-white text-xs">
              Inserir Tabela
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 gap-2">
        <Button variant="outline" size="sm" onClick={onBack} className="text-xs">
          ← Estrutura
        </Button>

        <Button
          onClick={onNext}
          size="sm"
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs px-6 font-semibold"
        >
          Referências →
        </Button>
      </div>
    </div>
  );
};