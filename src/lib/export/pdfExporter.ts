import { showSuccess, showError } from '@/utils/toast';

export async function exportDocumentToPdf(containerId: string, filename: string): Promise<void> {
  try {
    const container = document.getElementById(containerId);
    if (!container) {
      showError('Elemento do documento não foi encontrado.');
      return;
    }

    // Aciona a geração vetorial nativa do navegador para PDF
    // (Garante texto real vetorial, pesquisável com Ctrl+F, selecionável e nítido a 800% de zoom)
    window.print();
    showSuccess('Janela de PDF aberta! Escolha "Salvar como PDF".');
  } catch (error) {
    console.error('Erro ao gerar o PDF vetorial:', error);
    showError('Ocorreu uma falha ao abrir a geração do PDF.');
  }
}