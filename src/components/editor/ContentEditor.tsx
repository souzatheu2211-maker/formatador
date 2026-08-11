import React, { useState, useRef } from 'react';
import {
  FileEdit,
  Quote,
  Image as ImageIcon,
  Table as TableIcon,
  Bold,
  Upload,
  Type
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

  text = text.replace(/<\/p>\s*<p>/gi, '\n\n');
  text = text.replace(/<\/p>/gi, '\n\n');
  text = text.replace(/<p>/gi, '');
  text = text.replace(/<(?!\/?b\b)[^>]+>/gi, '');

  return text.replace(/\n{3,}/g, '\n\n').trim();
}

function plainTextToHtml(text: string): string {
  if (!text) return '';
  const blocks = text.split(/\n{2,}/);
  return blocks
    .map((block) => {
      const trimmed = block.trim();
      if (!trimmed) return '';

      const longQuoteMatch = trimmed.match(/^\[CITAÇÃO LONGA:\s*([\s\S]+)\]$/i);
      if (longQuoteMatch) {
        const quoteContent = longQuoteMatch[1];
        return `<div class="abnt-long-quote my-4 text-xs italic" style="margin-left: 4cm; font-size: 10pt; line-height: 1.0; font-style: italic;"><p>${quoteContent}</p></div>`;
      }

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

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [fontSizeClass, setFontSizeClass] = useState<'text-xs sm:text-sm' | 'text-sm sm:text-base' | 'text-xs'>('text-xs sm:text-sm');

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

  const currentSection =
    project.sections.find((s) => s.id === selectedSectionId) || project.sections[0];

  const plainTextContent = currentSection ? htmlToPlainText(currentSection.content || '') : '';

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

  const insertTextAtCursor = (textToInsert: string) => {
    const textarea = textareaRef.current;
    if (!textarea) {
      handleUpdateSectionRawContent(plainTextContent + textToInsert);
      return;
    }

    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const current = plainTextContent;

    const newText = current.substring(0, start) + textToInsert + current.substring(end);
    handleUpdateSectionRawContent(newText);

    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(start + textToInsert.length, start + textToInsert.length);
    }, 50);
  };

  const handleApplyBold = () => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart || 0;
    const end = textarea.selectionEnd || 0;
    const selectedText = plainTextContent.substring(start, end);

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
    showSuccess('Citação longa inserida na caixa de texto!');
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
      <div className="bg-white/10 backdrop-blur-md p-4 sm:p-6 rounded-2xl border border-white/20 shadow-xl">
        <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <FileEdit className="w-5 h-5 text-cyan-400" />
          3. Redação e Conteúdo dos Capítulos
        </h2>
        <p className="text-xs sm:text-sm text-slate-200 mt-1">
          Digite ou cole o texto do capítulo. A formatação ABNT será aplicada automaticamente.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left Sidebar: Sections List */}
        <div className="lg:col-span-1 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shadow-xl space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 px-2 mb-2">
            Sumário / Capítulos
          </h3>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-2 lg:pb-0">
            {project.sections.map((sec) => {
              const isSelected = sec.id === currentSection.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => setSelectedSectionId(sec.id)}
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
        <div className="lg:col-span-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 shadow-xl flex flex-col min-h-[480px]">
          
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <span className="font-mono text-xs font-bold text-cyan-400">
                {currentSection.numbering || 'Seção'}
              </span>
              <h3 className="text-sm sm:text-md font-bold text-white truncate">
                {currentSection.title}
              </h3>
            </div>
            <span className="text-[11px] text-cyan-300 hidden sm:inline-block font-semibold">Formatação ABNT Ativa</span>
          </div>

          {/* Editor Formatting Toolbar */}
          <div className="p-2.5 bg-black/40 border-b border-white/10 flex flex-wrap items-center gap-2">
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

          {/* Text Area */}
          <div className="p-4 flex-1 flex flex-col">
            <textarea
              ref={textareaRef}
              className={`w-full flex-1 min-h-[320px] p-4 font-serif ${fontSizeClass} bg-black/50 border border-white/20 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-400 leading-relaxed whitespace-pre-wrap placeholder-slate-400`}
              value={plainTextContent}
              onChange={(e) => handleUpdateSectionRawContent(e.target.value)}
              placeholder="Digite seu texto aqui...\n\nPressione Enter duas vezes para começar um novo parágrafo."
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
          onClick={onNext}
          size="sm"
          className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs px-6 font-bold rounded-xl shadow-lg shadow-cyan-500/20"
        >
          Referências →
        </Button>
      </div>
    </div>
  );
};