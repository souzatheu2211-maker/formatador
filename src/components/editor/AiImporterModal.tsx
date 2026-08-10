import React, { useState } from 'react';
import { Sparkles, FileText, CheckCircle2, Upload, FileCode, Loader2 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { parseRawTextToSections } from '@/lib/abnt/aiParser';
import { extractTextFromFile } from '@/lib/abnt/fileExtractor';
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
  const [isLoadingFile, setIsLoadingFile] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsLoadingFile(true);
    setUploadedFileName(file.name);

    try {
      const extractedText = await extractTextFromFile(file);
      setInputText(extractedText);
      showSuccess(`Texto extraído com sucesso de "${file.name}"!`);
    } catch (err: any) {
      console.error(err);
      showError(err.message || 'Erro ao ler o arquivo. Tente colar o texto manualmente.');
      setUploadedFileName(null);
    } finally {
      setIsLoadingFile(false);
    }
  };

  const handleProcessImport = () => {
    if (!inputText.trim()) {
      showError('Cole o texto ou envie um arquivo antes de organizar.');
      return;
    }

    const rawSections = parseRawTextToSections(inputText);
    const formattedSections = calculateSectionNumbers(rawSections);

    onImport(formattedSections);
    showSuccess(`IA organizou ${formattedSections.length} seções e gerou o sumário automático!`);
    setInputText('');
    setUploadedFileName(null);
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
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-indigo-700 font-bold text-lg">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            Importador Inteligente com IA (PDF, Word, TXT)
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-600">
            Envie o arquivo do seu trabalho em <strong>PDF</strong>, <strong>Word (.docx)</strong> ou <strong>Texto (.txt)</strong>, ou cole o texto. A IA identificará capítulos, subseções e gerará o sumário ABNT automaticamente!
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          {/* File Upload Box */}
          <div className="border-2 border-dashed border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 rounded-xl p-4 text-center transition-all">
            <label className="cursor-pointer flex flex-col items-center justify-center space-y-2">
              {isLoadingFile ? (
                <div className="flex items-center space-x-2 text-indigo-700 font-medium text-xs">
                  <Loader2 className="w-5 h-5 animate-spin text-indigo-600" />
                  <span>Lendo e extraindo o texto do arquivo...</span>
                </div>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center">
                    <Upload className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-indigo-900 block">
                      Clique para carregar arquivo (PDF, Word .docx, .txt)
                    </span>
                    <span className="text-[11px] text-slate-500">
                      O arquivo será lido no seu navegador com total privacidade
                    </span>
                  </div>
                </>
              )}
              <input
                type="file"
                accept=".pdf, .docx, .txt, .md"
                className="hidden"
                disabled={isLoadingFile}
                onChange={handleFileUpload}
              />
            </label>

            {uploadedFileName && !isLoadingFile && (
              <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-indigo-100 text-indigo-800 rounded-full text-xs font-semibold">
                <FileCode className="w-3.5 h-3.5" />
                <span>Arquivo carregado: {uploadedFileName}</span>
              </div>
            )}
          </div>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-2 text-[10px] text-slate-400 uppercase font-semibold">ou cole o texto manualmente</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <label className="text-xs font-semibold text-slate-700">
                Texto do trabalho:
              </label>
              <button
                onClick={() => {
                  setInputText(sampleText);
                  setUploadedFileName(null);
                }}
                className="text-xs font-medium text-indigo-600 hover:underline flex items-center gap-1"
              >
                <FileText className="w-3.5 h-3.5" />
                Carregar Exemplo
              </button>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Exemplo:\n1. INTRODUÇÃO\nSeu texto aqui...\n\n2. METODOLOGIA\nSeu texto da metodologia..."
              className="w-full h-56 p-3 border border-slate-200 rounded-lg text-xs font-mono focus:ring-2 focus:ring-indigo-500 focus:outline-none"
            />
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-lg p-3 text-xs text-indigo-900 space-y-1">
            <p className="font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> O que a IA fará:
            </p>
            <ul className="list-disc pl-5 space-y-0.5 text-slate-700 text-[11px]">
              <li>Identificará títulos principais (1. INTRODUÇÃO) e subseções (1.1, 2.1).</li>
              <li>Estruturará a ordem dos capítulos e o sumário ABNT automático.</li>
              <li>Distribuirá cada parágrafo na sua respectiva seção para você revisar.</li>
            </ul>
          </div>
        </div>

        <DialogFooter className="gap-2 sm:gap-0">
          <Button variant="outline" onClick={onClose} className="text-xs">
            Cancelar
          </Button>
          <Button
            onClick={handleProcessImport}
            disabled={isLoadingFile || !inputText.trim()}
            className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"
          >
            <Sparkles className="w-4 h-4 mr-1.5" />
            Organizar e Gerar Trabalho com IA
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};