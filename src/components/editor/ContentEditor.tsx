import React, { useState, useEffect, useRef } from 'react';
import {
  FileEdit,
  Quote,
  Image as ImageIcon,
  Table as TableIcon,
  Bold,
  Type,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AbntProject } from '@/types/abnt';
import { showSuccess, showError } from '@/utils/toast';

interface ContentEditorProps {
  project: AbntProject;
  onChange: (updated: AbntProject) => void;
  onNext: () => void;
  onBack: () => void;
}

function htmlToPlainText(html: string): string {
  if (!html) return '';
  let text = html;

  text = text.replace(/<div class="abnt-long-quote[^"]*">([\s\S]*?)<\/div>/gi, (_, inner) => {
    const cleanQuote = inner.replace(/<[^>]+>/g, '').trim();
    return `\n\n[CITAÇÃO LONGA: ${cleanQuote}]\n\n`;
  });

  text = text.replace(/<br\s*\/?>/gi, '\n');
  text = text.replace(/<\/p>\s*<p>/gi, '\n\n');
  text = text.replace(/<\/p>/gi, '\n\n');
  text = text.replace(/<p>/gi, '');
  text = text.replace(/<(?!\/?b\b)[^>]+>/gi, '');

  return text;
}

function plainTextToHtml(text: string): string {
  if (!text) return '';
  const blocks = text.split(/\n{2,}/);
  return blocks
    .map((block) => {
      if (!block) return '';

      const longQuoteMatch = block.trim().match(/^\[CITAÇÃO LONGA:\s*([\s\S]+)\]$/i);
      if (longQuoteMatch) {
        const quoteContent = longQuoteMatch[1];
        return `<div class="abnt-long-quote my-4 text-xs italic" style="margin-left: 4cm; font-size: 10pt; line-height: 1.0; font-style: italic;"><p>${quoteContent}</p></div>`;
      }

      const paragraphContent = block.replace(/\n/g, '<br/>');
      return `<p>${paragraphContent}</p>`;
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

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  const [fontSizeClass, setFontSizeClass] = useState<'text-xs sm:text-sm' | 'text-sm sm:text-base' | 'text-xs'>('text-xs sm:text-sm');
  const [isExpanded, setIsExpanded] = useState(false);

  const currentSection =
    project.sections.find((s) => s.id === selectedSectionId) || project.sections[0];

  // Estado local para digitação fluida sem latência de re-renderização global
  const [localText, setLocalText] = useState<string>('');

  // Sincroniza o texto local quando o usuário escolhe outro capítulo
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (currentSection) {
      setLocalText(htmlToPlainText(currentSection.content || ''));
    }
  }, [selectedSectionId]);

  // Função para salvar alterações no pai
  const syncToParent = (textValue: string) => {
    if (!currentSection) return;
    const htmlContent = plainTextToHtml(textValue);
    const updatedSections = project.sections.map((s) =>
      s.id === currentSection.id ? { ...s, content: htmlContent } : s
    );
    onChange({
      ...project,
      sections: updatedSections,
    });
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setLocalText(val);

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      syncToParent(val);
    }, 350);
  };

  const handleTextareaBlur = () => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    syncToParent(localText);
  };

  // Modals state
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteText, setQuoteText] = useState('');
  const [quoteAuthor, setQuoteAuthor] = useState('');
  const [quoteYear, setQuoteYear] = useState('');
  const [quotePage, setQuotePage] = useState('');

  const [isImgModalOpen, setIsImgModalOpen] = useState(false);
  const [imgUrl, setImgUrl] = useState('');
  const [imgCaption, setImgCaption] = useState('');
  const [imgSource, setImgSource] = useState('Elaborado pelo autor');

  const [isTableModalOpen, setIsTableModalOpen] = useState(false);
  const [tableTitle, setTableTitle] = useState('');
  const [tableSource, setTableSource] = useState('Elaborado pelo autor');
  const [tableRows, setTableRows] = useState(3);
  const [tableCols, setTableCols] = useState(3);

  const insertTextAtCursor = (textToInsert: string) => {
    const textarea = textareaRef.current;
    const start = textarea?.selectionStart ?? localText.length;
    const end = textarea?.selectionEnd ?? localText.length;

    const newText = localText.substring(0, start) + textToInsert + localText.substring(end);
    setLocalText(newText);
    syncToParent(newText);

    setTimeout(() => {
      if (textarea) {
        textarea.focus();
        textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length);
      }
    }, 50);
  };

  const handleApplyBold = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const selectedText = localText.substring(start, end);

    if (selectedText) {
      const bolded = `<b>${selectedText}</b>`;
      insertTextAtCursor(bolded);
    } else {
      insertTextAtCursor('<b>texto em negrito</b>');
    }
  };

  const handleInsertLongQuoteFromModal = () => {
    if (!quoteText.trim()) {
      showError('Digite o texto da citação.');
      return;
    }

    const citationRef = quoteAuthor.trim()
      ? ` (${quoteAuthor.toUpperCase()}${quoteYear ? `, ${quoteYear}` : ''}${quotePage ? `, p. ${quotePage}` : ''})`
      : '';

    const quoteBlock = `\n\n[CITAÇÃO LONGA: "${quoteText.trim()}"${citationRef}]\n\n`;
    insertTextAtCursor(quoteBlock);

    setIsQuoteModalOpen(false);
    setQuoteText('');
    setQuoteAuthor('');
    setQuoteYear('');
    setQuotePage('');
    showSuccess('Citação longa inserida com recuo ABNT de 4cm!');
  };

  const handleLocalImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        setImgUrl(dataUrl);
        showSuccess('Imagem carregada!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleInsertImage = () => {
    if (!imgUrl) {
      showError('Selecione um arquivo de imagem.');
      return;
    }

    const figNum = Math.floor(Math.random() * 10) + 1;
    const imgHtml = `\n\n<div class="my-6 text-center space-y-2 bg-slate-50 p-4 rounded border border-slate-200"><p class="text-xs font-bold text-slate-700">Figura ${figNum} – ${imgCaption || 'Título da imagem'}</p><img src="${imgUrl}" alt="${imgCaption}" class="max-h-80 mx-auto object-contain rounded my-2" /><p class="text-xs text-slate-500 italic">Fonte: ${imgSource || 'Elaborado pelo autor'}.</p></div>\n\n`;

    insertTextAtCursor(imgHtml);
    setIsImgModalOpen(false);
    setImgUrl('');
    setImgCaption('');
    showSuccess('Figura inserida!');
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

    const tableHtml = `\n\n<div class="my-6 text-center space-y-2"><p class="text-xs font-bold text-slate-700 text-left">Tabela ${tabNum} – ${tableTitle || 'Distribuição dos dados'}</p><table class="w-full border-collapse border border-slate-300 my-2 text-left"><tbody>${tableRowsHtml}</tbody></table><p class="text-xs text-slate-500 italic text-left">Fonte: ${tableSource || 'Elaborado pelo autor'}.</p></div>\n\n`;

    insertTextAtCursor(tableHtml);
    setIsTableModalOpen(false);
    setTableTitle('');
    showSuccess('Tabela inserida!');
  };

  if (!currentSection) {
    return (
      <div className="p-8 text-center text-slate-300 text-xs">
        Nenhuma seção encontrada.
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 text-white">
      {/* Header */}
      <div className="bg-[#0b1528]/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/15 shadow-xl">
        <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <FileEdit className="w-5 h-5 text-cyan-400" />
          3. Redação e Conteúdo dos Capítulos
        </h2>
        <p className="text-xs sm:text-sm text-slate-200 mt-1">
          Escreva livremente o texto do seu trabalho. Use o botão de Citação Longa para recuos automáticos de 4cm ou a tela cheia para digitar confortavelmente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left Sidebar: Sections List */}
        <div className="lg:col-span-1 bg-[#0b1528]/80 backdrop-blur-sm p-4 rounded-2xl border border-white/15 shadow-xl space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 px-2 mb-2">
            Sumário / Capítulos
          </h3>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-2 lg:pb-0">
            {project.sections.map((sec) => {
              const isSelected = sec.id === currentSection.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    syncToParent(localText);
                    setSelectedSectionId(sec.id);
                  }}
                  className={`min-w-[140px] lg:min-w-0 text-left px-3 py-2 rounded-xl text-xs font-medium transition-all flex items-center justify-between shrink-0 lg:shrink ${
                    isSelected
                      ? 'bg-cyan-600 text-white font-bold shadow-lg'
                      : 'text-slate-200 hover:bg-white/10'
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
        <div
          className={`lg:col-span-3 bg-[#0b1528] rounded-2xl border border-white/20 shadow-2xl flex flex-col transition-all duration-200 ${
            isExpanded
              ? 'fixed inset-2 sm:inset-6 z-50 rounded-3xl backdrop-blur-2xl bg-[#091326]'
              : 'min-h-[480px]'
          }`}
        >
          
          <div className="p-3.5 sm:p-4 border-b border-white/15 flex items-center justify-between bg-black/30 rounded-t-2xl">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-bold text-cyan-400">
                {currentSection.numbering || 'Seção'}
              </span>
              <h3 className="text-sm sm:text-md font-bold text-white truncate">
                {currentSection.title}
              </h3>
            </div>

            <div className="flex items-center space-x-2">
              <span className="text-[11px] text-cyan-300 hidden sm:inline-block font-semibold">Formatação ABNT</span>
              
              {/* Expand / Fullscreen Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-xs bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-400/40 h-8 px-2.5 rounded-xl font-bold"
                title={isExpanded ? 'Reduzir tamanho' : 'Expandir caixa de texto em tela cheia'}
              >
                {isExpanded ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5 mr-1" />
                    <span className="hidden sm:inline">Reduzir</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5 mr-1" />
                    <span>Expandir</span>
                  </>
                )}
              </Button>
            </div>
          </div>

          {/* Editor Formatting Toolbar */}
          <div className="p-2.5 bg-black/50 border-b border-white/10 flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleApplyBold}
              className="text-xs bg-white/10 text-white border-white/20 hover:bg-white/20 font-bold"
            >
              <Bold className="w-3.5 h-3.5 mr-1" />
              Negrito
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsQuoteModalOpen(true)}
              className="text-xs bg-cyan-500/20 text-cyan-300 border-cyan-400/40 hover:bg-cyan-500/30 font-bold"
            >
              <Quote className="w-3.5 h-3.5 mr-1 text-cyan-400" />
              + Citação Longa (4cm)
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsImgModalOpen(true)}
              className="text-xs bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              <ImageIcon className="w-3.5 h-3.5 mr-1" />
              + Figura
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTableModalOpen(true)}
              className="text-xs bg-white/10 text-white border-white/20 hover:bg-white/20"
            >
              <TableIcon className="w-3.5 h-3.5 mr-1" />
              + Tabela
            </Button>

            <div className="ml-auto flex items-center space-x-1">
              <Type className="w-3.5 h-3.5 text-slate-300" />
              <Select
                value={fontSizeClass}
                onValueChange={(val: any) => setFontSizeClass(val)}
              >
                <SelectTrigger className="h-8 text-xs w-28 bg-black/40 border-white/20 text-white">
                  <SelectValue placeholder="Tamanho" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-white/20 text-white">
                  <SelectItem value="text-xs">Fonte 10pt (Citação)</SelectItem>
                  <SelectItem value="text-xs sm:text-sm">Fonte 12pt (Padrão)</SelectItem>
                  <SelectItem value="text-sm sm:text-base">Fonte 14pt (Grande)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Text Area Livre */}
          <div className="p-3 sm:p-4 flex-1 flex flex-col">
            <textarea
              ref={textareaRef}
              className={`w-full flex-1 p-4 font-serif ${fontSizeClass} bg-slate-950/90 border border-white/20 text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 leading-relaxed whitespace-pre-wrap placeholder-slate-400 shadow-inner ${
                isExpanded ? 'min-h-[70vh]' : 'min-h-[360px]'
              }`}
              value={localText}
              onChange={handleTextareaChange}
              onBlur={handleTextareaBlur}
              placeholder="Digite seu texto livremente aqui...\n\nPressione Enter para mudar de linha ou pular parágrafos."
            />
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex justify-between pt-4 gap-2">
        <Button variant="outline" size="sm" onClick={onBack} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
          ← Estrutura
        </Button>

        <Button
          onClick={() => {
            syncToParent(localText);
            onNext();
          }}
          size="sm"
          className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs px-6 font-bold rounded-xl shadow-lg shadow-cyan-500/20"
        >
          Referências →
        </Button>
      </div>

      {/* MODAL 1: CITAÇÃO LONGA (4cm) */}
      <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
        <DialogContent className="bg-[#0f1d36] border-white/20 text-white rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-cyan-300">
              <Quote className="w-5 h-5 text-cyan-400" />
              Inserir Citação Longa (ABNT 4cm)
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-300">
              Citações diretas com mais de 3 linhas devem ter recuo de 4cm da margem esquerda, fonte tamanho 10pt e espaçamento simples.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="space-y-1">
              <Label className="text-xs text-slate-200">Texto Citado</Label>
              <textarea
                value={quoteText}
                onChange={(e) => setQuoteText(e.target.value)}
                rows={4}
                placeholder="Digite ou cole aqui o trecho exato do livro ou artigo..."
                className="w-full p-2.5 text-xs bg-black/50 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-cyan-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-[11px] text-slate-200">Autor</Label>
                <Input
                  value={quoteAuthor}
                  onChange={(e) => setQuoteAuthor(e.target.value)}
                  placeholder="SILVA"
                  className="text-xs h-8 bg-black/50 border-white/20 text-white uppercase"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-[11px] text-slate-200">Ano</Label>
                <Input
                  value={quoteYear}
                  onChange={(e) => setQuoteYear(e.target.value)}
                  placeholder="2024"
                  className="text-xs h-8 bg-black/50 border-white/20 text-white"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-[11px] text-slate-200">Página</Label>
                <Input
                  value={quotePage}
                  onChange={(e) => setQuotePage(e.target.value)}
                  placeholder="45"
                  className="text-xs h-8 bg-black/50 border-white/20 text-white"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsQuoteModalOpen(false)} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
              Cancelar
            </Button>
            <Button onClick={handleInsertLongQuoteFromModal} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl">
              Inserir Citação
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 2: INSERIR FIGURA */}
      <Dialog open={isImgModalOpen} onOpenChange={setIsImgModalOpen}>
        <DialogContent className="bg-[#0f1d36] border-white/20 text-white rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-cyan-300">
              <ImageIcon className="w-5 h-5 text-cyan-400" />
              Inserir Figura / Imagem
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="space-y-1">
              <Label className="text-xs text-slate-200">Arquivo de Imagem</Label>
              <Input
                type="file"
                accept="image/*"
                onChange={handleLocalImageUpload}
                className="text-xs bg-black/50 border-white/20 text-white"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-slate-200">Título / Legenda da Figura</Label>
              <Input
                value={imgCaption}
                onChange={(e) => setImgCaption(e.target.value)}
                placeholder="Ex: Gráfico de produtividade acadêmica"
                className="text-xs h-8 bg-black/50 border-white/20 text-white"
              />
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-slate-200">Fonte</Label>
              <Input
                value={imgSource}
                onChange={(e) => setImgSource(e.target.value)}
                placeholder="Ex: Elaborado pelo autor (2026)"
                className="text-xs h-8 bg-black/50 border-white/20 text-white"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsImgModalOpen(false)} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
              Cancelar
            </Button>
            <Button onClick={handleInsertImage} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl">
              Inserir Imagem
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* MODAL 3: INSERIR TABELA */}
      <Dialog open={isTableModalOpen} onOpenChange={setIsTableModalOpen}>
        <DialogContent className="bg-[#0f1d36] border-white/20 text-white rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-cyan-300">
              <TableIcon className="w-5 h-5 text-cyan-400" />
              Inserir Tabela
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="space-y-1">
              <Label className="text-xs text-slate-200">Título da Tabela</Label>
              <Input
                value={tableTitle}
                onChange={(e) => setTableTitle(e.target.value)}
                placeholder="Ex: Dados estatísticos da amostra"
                className="text-xs h-8 bg-black/50 border-white/20 text-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <Label className="text-xs text-slate-200">Linhas</Label>
                <Input
                  type="number"
                  min={1}
                  max={10}
                  value={tableRows}
                  onChange={(e) => setTableRows(parseInt(e.target.value) || 2)}
                  className="text-xs h-8 bg-black/50 border-white/20 text-white"
                />
              </div>

              <div className="space-y-1">
                <Label className="text-xs text-slate-200">Colunas</Label>
                <Input
                  type="number"
                  min={1}
                  max={6}
                  value={tableCols}
                  onChange={(e) => setTableCols(parseInt(e.target.value) || 2)}
                  className="text-xs h-8 bg-black/50 border-white/20 text-white"
                />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-xs text-slate-200">Fonte</Label>
              <Input
                value={tableSource}
                onChange={(e) => setTableSource(e.target.value)}
                placeholder="Ex: Elaborado pelo autor"
                className="text-xs h-8 bg-black/50 border-white/20 text-white"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsTableModalOpen(false)} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
              Cancelar
            </Button>
            <Button onClick={handleInsertTable} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl">
              Inserir Tabela
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};