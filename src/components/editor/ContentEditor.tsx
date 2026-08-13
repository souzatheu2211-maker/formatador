import React, { useState, useEffect, useRef } from 'react';
import {
  FileEdit,
  Quote,
  Maximize2,
  Check,
  Clipboard,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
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
  const popupTextareaRef = useRef<HTMLTextAreaElement>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Guarda a posição do cursor/seleção na caixa de texto
  const savedSelectionRef = useRef<{ start: number; end: number }>({ start: 0, end: 0 });

  // Pop-Up de Escrita Expandida State
  const [isExpandedModalOpen, setIsExpandedModalOpen] = useState(false);
  const [popupText, setPopupText] = useState('');

  const currentSectionIndex = project.sections.findIndex((s) => s.id === selectedSectionId);
  const currentSection = project.sections[currentSectionIndex >= 0 ? currentSectionIndex : 0];

  // Estado local para digitação fluida
  const [localText, setLocalText] = useState<string>('');

  // Sincroniza o texto local quando o usuário escolhe outro capítulo
  useEffect(() => {
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    if (currentSection) {
      const textVal = htmlToPlainText(currentSection.content || '');
      setLocalText(textVal);
      setPopupText(textVal);
      savedSelectionRef.current = { start: textVal.length, end: textVal.length };
    }
  }, [selectedSectionId]);

  // Atualiza e salva a posição do cursor sempre que o usuário clica ou digita
  const updateCursorPosition = (isPopup = false) => {
    const ref = isPopup ? popupTextareaRef.current : textareaRef.current;
    if (ref) {
      savedSelectionRef.current = {
        start: ref.selectionStart ?? 0,
        end: ref.selectionEnd ?? 0,
      };
    }
  };

  // Função para salvar alterações no pai
  const syncToParent = (textValue: string, targetSectionId = currentSection?.id) => {
    if (!targetSectionId) return;
    const htmlContent = plainTextToHtml(textValue);
    const updatedSections = project.sections.map((s) =>
      s.id === targetSectionId ? { ...s, content: htmlContent } : s
    );
    onChange({
      ...project,
      sections: updatedSections,
    });
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>, isPopup = false) => {
    const val = e.target.value;
    updateCursorPosition(isPopup);

    if (isPopup) {
      setPopupText(val);
      setLocalText(val);
    } else {
      setLocalText(val);
      setPopupText(val);
    }

    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    debounceTimerRef.current = setTimeout(() => {
      syncToParent(val);
    }, 350);
  };

  const handleTextareaBlur = (isPopup = false) => {
    updateCursorPosition(isPopup);
    if (debounceTimerRef.current) {
      clearTimeout(debounceTimerRef.current);
    }
    syncToParent(isPopup ? popupText : localText);
  };

  // Navegar entre capítulos
  const handleNavigateSection = (direction: 'prev' | 'next', isPopup = false) => {
    const textToSave = isPopup ? popupText : localText;
    syncToParent(textToSave);

    const targetIndex = direction === 'prev' ? currentSectionIndex - 1 : currentSectionIndex + 1;
    if (targetIndex >= 0 && targetIndex < project.sections.length) {
      setSelectedSectionId(project.sections[targetIndex].id);
    }
  };

  const insertTextAtCursor = (textToInsert: string, targetTextarea: 'main' | 'popup' = 'main') => {
    const isPopup = targetTextarea === 'popup';
    const textarea = isPopup ? popupTextareaRef.current : textareaRef.current;
    const currentVal = isPopup ? popupText : localText;

    let start = savedSelectionRef.current.start;
    let end = savedSelectionRef.current.end;

    // Se a posição salva for inválida, coloca no final
    if (start < 0 || start > currentVal.length) start = currentVal.length;
    if (end < 0 || end > currentVal.length) end = currentVal.length;

    const newText = currentVal.substring(0, start) + textToInsert + currentVal.substring(end);

    if (isPopup) {
      setPopupText(newText);
      setLocalText(newText);
      syncToParent(newText);
    } else {
      setLocalText(newText);
      setPopupText(newText);
      syncToParent(newText);
    }

    const newCursorPos = start + textToInsert.length;
    savedSelectionRef.current = { start: newCursorPos, end: newCursorPos };

    setTimeout(() => {
      if (textarea) {
        textarea.focus();
        textarea.setSelectionRange(newCursorPos, newCursorPos);
      }
    }, 50);
  };

  // Botão de Colar do Clipboard
  const handlePasteFromClipboard = async (target: 'main' | 'popup' = 'main') => {
    try {
      const textFromClipboard = await navigator.clipboard.readText();
      if (textFromClipboard) {
        insertTextAtCursor(textFromClipboard, target);
        showSuccess('Texto colado!');
      } else {
        showError('A área de transferência está vazia.');
      }
    } catch (err) {
      showError('Use Ctrl+V para colar diretamente.');
    }
  };

  // Handler para abrir o Pop Up de escrita livre
  const handleOpenExpandedModal = () => {
    setPopupText(localText);
    setIsExpandedModalOpen(true);
  };

  // Salvar alterações feitas no Pop Up ao fechar
  const handleSaveFromPopup = () => {
    setLocalText(popupText);
    syncToParent(popupText);
    setIsExpandedModalOpen(false);
    showSuccess('Capítulo salvo!');
  };

  // Citação Modal State
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteText, setQuoteText] = useState('');

  const handleOpenQuoteModal = (isPopup = false) => {
    updateCursorPosition(isPopup);
    setIsQuoteModalOpen(true);
  };

  const handlePasteQuoteModal = async () => {
    try {
      const textFromClipboard = await navigator.clipboard.readText();
      if (textFromClipboard) {
        setQuoteText((prev) => (prev ? `${prev}\n${textFromClipboard}` : textFromClipboard));
        showSuccess('Citação colada com sucesso!');
      } else {
        showError('A área de transferência está vazia.');
      }
    } catch (err) {
      showError('Use Ctrl+V para colar na caixa de texto.');
    }
  };

  const handleInsertLongQuoteFromModal = () => {
    if (!quoteText.trim()) {
      showError('Digite ou cole o texto da citação.');
      return;
    }

    const quoteBlock = `\n\n[CITAÇÃO LONGA: ${quoteText.trim()}]\n\n`;
    
    if (isExpandedModalOpen) {
      insertTextAtCursor(quoteBlock, 'popup');
    } else {
      insertTextAtCursor(quoteBlock, 'main');
    }

    setIsQuoteModalOpen(false);
    setQuoteText('');
    showSuccess('Citação longa de 4cm inserida!');
  };

  if (!currentSection) {
    return (
      <div className="p-8 text-center text-slate-300 text-xs">
        Nenhuma seção encontrada.
      </div>
    );
  }

  const wordCount = popupText.trim() ? popupText.trim().split(/\s+/).length : 0;

  const dynamicPlaceholder = `Digite ou cole o texto do capítulo "${currentSection.title}" aqui...\n\nExemplo:\nApresente neste espaço a fundamentação teórica, argumentos e parágrafos do seu trabalho. Use os botões acima para colar e incluir citações.`;

  return (
    <div className="max-w-6xl mx-auto space-y-6 pb-12 text-white">
      {/* Header */}
      <div className="bg-[#0b1528]/80 backdrop-blur-sm p-4 sm:p-6 rounded-2xl border border-white/15 shadow-xl">
        <h2 className="text-lg sm:text-xl font-bold flex items-center gap-2">
          <FileEdit className="w-5 h-5 text-cyan-400" />
          3. Redação e Conteúdo dos Capítulos
        </h2>
        <p className="text-xs sm:text-sm text-slate-200 mt-1">
          Escreva ou cole o texto do seu trabalho. Alterne facilmente entre os capítulos.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left Sidebar: Sections List */}
        <div className="lg:col-span-1 bg-[#0b1528]/80 backdrop-blur-sm p-4 rounded-2xl border border-white/15 shadow-xl space-y-2">
          <h3 className="text-xs font-bold uppercase tracking-wider text-cyan-300 px-2 mb-2">
            Sumário / Capítulos
          </h3>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-visible gap-1.5 pb-2 lg:pb-0">
            {project.sections.map((sec, idx) => {
              const isSelected = sec.id === currentSection.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => {
                    syncToParent(localText);
                    setSelectedSectionId(sec.id);
                  }}
                  className={`min-w-[140px] lg:min-w-0 text-left px-3 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between shrink-0 lg:shrink ${
                    isSelected
                      ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg border border-cyan-300/40'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <span className="truncate">
                    {sec.numbering ? `${sec.numbering} ` : `${idx + 1}. `}
                    {sec.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Panel: Section Content Editor */}
        <div className="lg:col-span-3 bg-[#0b1528]/80 backdrop-blur-sm rounded-2xl border border-white/15 shadow-xl flex flex-col min-h-[480px] overflow-hidden">
          
          {/* Header do capítulo atual */}
          <div className="p-3.5 sm:p-4 border-b border-white/10 bg-black/20 flex items-center justify-between gap-3">
            <div className="flex items-center space-x-2.5 min-w-0">
              <span className="bg-cyan-500/20 text-cyan-300 border border-cyan-400/40 px-2.5 py-1 rounded-xl text-xs font-mono font-bold shrink-0">
                {currentSectionIndex + 1} / {project.sections.length}
              </span>
              <h3 className="text-sm sm:text-base font-extrabold text-white truncate">
                {currentSection.numbering ? `${currentSection.numbering} ` : ''}{currentSection.title}
              </h3>
            </div>

            {/* Grupo de Navegação entre Capítulos */}
            <div className="flex items-center space-x-1 shrink-0 bg-black/40 p-1 rounded-xl border border-white/10">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavigateSection('prev')}
                disabled={currentSectionIndex <= 0}
                className="h-7 px-2 text-xs font-bold text-slate-200 hover:text-white disabled:opacity-30 rounded-lg"
                title="Capítulo anterior"
              >
                <ChevronLeft className="w-4 h-4 mr-0.5" />
                <span className="hidden sm:inline">Anterior</span>
              </Button>

              <div className="h-4 w-px bg-white/20" />

              <Button
                variant="ghost"
                size="sm"
                onClick={() => handleNavigateSection('next')}
                disabled={currentSectionIndex >= project.sections.length - 1}
                className="h-7 px-2 text-xs font-bold text-slate-200 hover:text-white disabled:opacity-30 rounded-lg"
                title="Próximo capítulo"
              >
                <span className="hidden sm:inline">Próximo</span>
                <ChevronRight className="w-4 h-4 ml-0.5" />
              </Button>
            </div>
          </div>

          {/* Barra de Ferramentas Organizada Apenas com Ações Diretas */}
          <div className="p-2.5 bg-black/50 border-b border-white/10 flex items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePasteFromClipboard('main')}
                className="text-xs bg-gradient-to-r from-cyan-600/40 to-blue-600/40 text-cyan-200 border-cyan-400/50 hover:from-cyan-500/50 font-extrabold h-8 px-3 rounded-xl shadow-md"
              >
                <Clipboard className="w-3.5 h-3.5 mr-1.5 text-cyan-300" />
                Colar
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenQuoteModal(false)}
                className="text-xs bg-cyan-500/20 text-cyan-300 border-cyan-400/40 hover:bg-cyan-500/30 font-bold h-8 px-3 rounded-xl"
              >
                <Quote className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                Citação (4cm)
              </Button>
            </div>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleOpenExpandedModal}
              className="text-xs bg-cyan-500/20 text-cyan-300 hover:bg-cyan-500/30 border border-cyan-400/40 h-8 px-3 rounded-xl font-bold flex items-center gap-1.5 shadow-sm"
              title="Abrir tela de escrita ampla"
            >
              <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
              <span>Expandir Editor</span>
            </Button>
          </div>

          {/* Text Area Livre */}
          <div className="p-4 flex-1 flex flex-col">
            <textarea
              ref={textareaRef}
              className="w-full flex-1 min-h-[340px] p-4 font-serif text-sm sm:text-base bg-slate-950/80 border border-white/20 text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 leading-relaxed whitespace-pre-wrap placeholder-slate-400 shadow-inner"
              value={localText}
              onChange={(e) => handleTextareaChange(e, false)}
              onBlur={() => handleTextareaBlur(false)}
              onClick={() => updateCursorPosition(false)}
              onKeyUp={() => updateCursorPosition(false)}
              onSelect={() => updateCursorPosition(false)}
              placeholder={dynamicPlaceholder}
            />
          </div>
        </div>
      </div>

      {/* Navigation Buttons between Steps */}
      <div className="flex justify-between items-center pt-4 gap-2">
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
          Ir para Referências →
        </Button>
      </div>

      {/* POP-UP DE ESCRITA EXPANDIDA / TELA CHEIA */}
      <Dialog open={isExpandedModalOpen} onOpenChange={(open) => {
        if (!open) handleSaveFromPopup();
        setIsExpandedModalOpen(open);
      }}>
        <DialogContent className="max-w-5xl w-[95vw] h-[90vh] bg-[#071122] border-cyan-500/30 text-white rounded-3xl shadow-2xl flex flex-col p-4 sm:p-6 overflow-hidden">
          
          <DialogHeader className="border-b border-white/15 pb-3 shrink-0">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <DialogTitle className="flex items-center gap-2 text-cyan-300 font-bold text-base sm:text-lg">
                  <Maximize2 className="w-5 h-5 text-cyan-400" />
                  Editor de Conteúdo
                </DialogTitle>
                <DialogDescription className="text-xs text-slate-300 font-medium">
                  Capítulo {currentSectionIndex + 1} de {project.sections.length}: <strong className="text-cyan-300 uppercase">{currentSection.numbering ? `${currentSection.numbering} ` : ''}{currentSection.title}</strong>
                </DialogDescription>
              </div>

              {/* BOTOES DE NAVEGAÇÃO ORGANIZADOS NO POP-UP */}
              <div className="flex items-center space-x-1 bg-black/60 p-1 rounded-xl border border-white/10">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigateSection('prev', true)}
                  disabled={currentSectionIndex <= 0}
                  className="h-7 px-2.5 text-xs font-bold text-slate-200 hover:text-white disabled:opacity-30 rounded-lg"
                >
                  <ChevronLeft className="w-4 h-4 mr-0.5" />
                  Anterior
                </Button>

                <span className="text-[11px] text-cyan-300 font-mono font-bold px-2">
                  {currentSectionIndex + 1} / {project.sections.length}
                </span>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => handleNavigateSection('next', true)}
                  disabled={currentSectionIndex >= project.sections.length - 1}
                  className="h-7 px-2.5 text-xs font-bold text-slate-200 hover:text-white disabled:opacity-30 rounded-lg"
                >
                  Próximo
                  <ChevronRight className="w-4 h-4 ml-0.5" />
                </Button>
              </div>
            </div>
          </DialogHeader>

          {/* Pop-Up Toolbar Organizada */}
          <div className="py-2.5 border-b border-white/10 flex flex-wrap items-center justify-between gap-2 shrink-0 bg-black/40 px-3 rounded-xl my-2">
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => handlePasteFromClipboard('popup')}
                className="text-xs bg-gradient-to-r from-cyan-600/40 to-blue-600/40 text-cyan-200 border-cyan-400/50 hover:from-cyan-500/50 font-extrabold h-8 px-3.5 rounded-xl shadow-md"
              >
                <Clipboard className="w-3.5 h-3.5 mr-1.5 text-cyan-300" />
                Colar
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleOpenQuoteModal(true)}
                className="text-xs bg-cyan-500/20 text-cyan-300 border-cyan-400/40 hover:bg-cyan-500/30 font-bold h-8 px-3 rounded-xl"
              >
                <Quote className="w-3.5 h-3.5 mr-1 text-cyan-400" />
                Citação (4cm)
              </Button>
            </div>

            <div className="text-[11px] text-cyan-300 font-mono">
              {wordCount} palavras
            </div>
          </div>

          {/* Area de Texto Ampla do Pop-Up */}
          <div className="flex-1 flex flex-col min-h-0 py-1">
            <textarea
              ref={popupTextareaRef}
              value={popupText}
              onChange={(e) => handleTextareaChange(e, true)}
              onBlur={() => handleTextareaBlur(true)}
              onClick={() => updateCursorPosition(true)}
              onKeyUp={() => updateCursorPosition(true)}
              onSelect={() => updateCursorPosition(true)}
              placeholder={`Digite ou cole aqui todo o texto do capítulo "${currentSection.title}" livremente...\n\nO conteúdo é salvo automaticamente ao mudar de capítulo ou fechar.`}
              className="w-full flex-1 h-full p-4 font-serif text-sm sm:text-base bg-slate-950/90 border border-white/20 text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-400 leading-relaxed whitespace-pre-wrap placeholder-slate-400 shadow-inner resize-none overflow-y-auto"
              autoFocus
            />
          </div>

          {/* Footer do Pop-Up */}
          <DialogFooter className="border-t border-white/15 pt-3 shrink-0 flex flex-row items-center justify-between gap-2">
            <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1">
              <Check className="w-3.5 h-3.5" />
              <span>Salvo automaticamente</span>
            </div>

            <Button
              onClick={handleSaveFromPopup}
              size="sm"
              className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl h-9 px-5 shadow-lg shadow-cyan-500/20"
            >
              Concluir & Salvar
            </Button>
          </DialogFooter>

        </DialogContent>
      </Dialog>

      {/* MODAL SIMPLIFICADO: CITAÇÃO LONGA (4cm) */}
      <Dialog open={isQuoteModalOpen} onOpenChange={setIsQuoteModalOpen}>
        <DialogContent className="bg-[#0f1d36] border-white/20 text-white rounded-2xl max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between text-cyan-300 font-bold text-base">
              <div className="flex items-center gap-2">
                <Quote className="w-5 h-5 text-cyan-400" />
                <span>Inserir Citação Longa (Recuo 4cm)</span>
              </div>
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-300">
              Cole o texto completo com a citação e a referência já incluída. O sistema aplicará automaticamente o recuo de 4cm e tamanho de fonte 10pt no PDF.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2">
            <div className="flex items-center justify-between">
              <Label className="text-xs text-slate-200 font-semibold">Texto da Citação + Referência</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={handlePasteQuoteModal}
                className="text-xs bg-gradient-to-r from-cyan-600/40 to-blue-600/40 text-cyan-200 border-cyan-400/50 hover:from-cyan-500/50 font-extrabold h-7 px-2.5 rounded-lg shadow-md"
              >
                <Clipboard className="w-3 h-3 mr-1 text-cyan-300" />
                Colar Texto
              </Button>
            </div>

            <textarea
              value={quoteText}
              onChange={(e) => setQuoteText(e.target.value)}
              rows={5}
              placeholder='Cole aqui a citação completa...\n\nExemplo:\n"O cuidado de enfermagem fundamenta-se no conhecimento científico e na escuta qualificada do indivíduo." (SILVA, 2024, p. 45)'
              className="w-full p-3 text-xs bg-black/60 border border-white/20 text-white rounded-xl focus:ring-2 focus:ring-cyan-400 focus:outline-none placeholder-slate-400 font-serif leading-relaxed"
            />
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsQuoteModalOpen(false)} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
              Cancelar
            </Button>
            <Button onClick={handleInsertLongQuoteFromModal} size="sm" className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl">
              Inserir Citação Longa
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};