import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { parseRawTextToSections } from '@/lib/abnt/aiParser';
import { Section } from '@/types/abnt';
import { calculateSectionNumbers } from '@/lib/abnt/formatter';
import { showSuccess, showError } from '@/utils/toast';

interface AiImporterModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (parsedSections: Section[]) => void;
}

export const AiImporterModal: React.FC<AiImporterModalProps> = ({
  isOpen,
  onClose,
  onImport,
}) => {
  const [inputText, setInputText] = useState('');

  const handleProcessImport = () => {
    if (!inputText.trim()) {
      showError('Cole o texto do trabalho antes de organizar.');
      return;
    }

    const rawSections = parseRawTextToSections(inputText);
    const formattedSections = calculateSectionNumbers(rawSections);

    onImport(formattedSections);
    showSuccess(`Assistente organizou ${formattedSections.length} seções e gerou o sumário automático!`);
    setInputText('');
    onClose();
  };

  const sampleText = `1. INTRODUÇÃO
A transformação digital na educação superior tem redefinido os processos pedagógicos e os modos de produção do conhecimento.

2. OBJETIVOS
Os objetivos do presente estudo subdividem-se em geral e específicos.

2.1 Objetivo Geral
Analisar o impacto do uso de softwares de formatação automática no ensino superior.

2.2 Objetivos Específicos
Mapear as principais dificuldades dos alunos com as normas ABNT e avaliar o ganho de produtividade.

3. METODOLOGIA
Trata-se de uma pesquisa descritiva de abordagem qualitativa, fundamentada na revisão bibliográfica.

4. CONSIDERAÇÕES FINAIS
Conclui-se que a automação normativa desonera o estudante das dificuldades operacionais da formatação.`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-[#0d1b33] border-white/20 text-white rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-cyan-400 font-bold text-lg">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            Organizador Automático de Tópicos e Sumário
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-300">
            Cole um texto bruto contendo os tópicos do seu trabalho. A inteligência do app identificará os capítulos (1. Introdução, 2. Metodologia, etc.) e gerará a estrutura com sumário ABNT automaticamente!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-200">
                Cole o texto do trabalho aqui:
              </label>
              <button
                onClick={() => setInputText(sampleText)}
                className="text-xs font-medium text-cyan-400 hover:underline flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                Carregar Exemplo
              </button>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Exemplo:\n1. INTRODUÇÃO\nSeu texto aqui...\n\n2. METODOLOGIA\nSeu texto da metodologia..."
              className="w-full h-60 p-3 border border-white/20 bg-black/50 text-white rounded-xl text-xs font-mono focus:ring-2 focus:ring-cyan-500 focus:outline-none"
            />
          </div>

          <div className="bg-cyan-950/60 border border-cyan-500/30 rounded-xl p-3 text-xs text-cyan-200 space-y-1">
            <p className="font-semibold flex items-center gap-1 text-cyan-300">
              <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400" /> O que será feito:
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-slate-300 text-[11px]">
              <li>Identificação de títulos principais (1. INTRODUÇÃO) e subseções (1.1, 2.1).</li>
              <li>Estruturação automática do sumário ABNT com numeração correta.</li>
              <li>Organização de cada parágrafo nos capítulos para você revisar e editar.</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose} className="text-xs bg-white/10 border-white/20 text-white hover:bg-white/20 rounded-xl">
            Cancelar
          </Button>
          <Button
            onClick={handleProcessImport}
            disabled={!inputText.trim()}
            className="bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl"
          >
            <Sparkles className="w-4 h-4 mr-1.5" />
            Organizar Trabalho
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};